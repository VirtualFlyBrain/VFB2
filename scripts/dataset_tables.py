#!/usr/bin/env python3
"""Write the dataset tables the docs render (data/datasets/*.json) from pdb.

Run by vfbterms.py at the start of each site build, so the tables follow the
knowledge base instead of being edited by hand; run it alone with
`python3 scripts/dataset_tables.py`. If pdb cannot be reached the existing files
are kept (they are committed), so a build never loses its tables.

Datasets counted: every DataSet that is not deprecated and has at least one member
(an image, Sample or Cluster linked by has_source); empty placeholders are left out.

Stage: for imaging datasets, from the templates their images are registered to
(L1 CNS, L3 CNS, otherwise adult); for scRNAseq and bulk RNA-seq datasets, from
their Samples' FBdv stages. A dataset at several stages is listed under each.

Shortcode: {{< dataset-table set="stages" stage="adult" >}} and friends
(themes/vfb-nova/layouts/shortcodes/dataset-table.html).
"""

import json
import os
import sys
from pathlib import Path

import requests

PDB = os.environ.get("VFB_PDB_URL", "http://pdb.virtualflybrain.org/db/neo4j/tx/commit")
OUT = Path(__file__).resolve().parent.parent / "data" / "datasets"
REPORT = "https://virtualflybrain.org/reports/"

# Broad stages, in life-cycle order: FBdv term (Samples) and display label.
STAGES = [
    ("embryo", "FBdv_00005289", "Embryo"),
    ("L1", "FBdv_00005337", "Larva — L1 (first instar)"),
    ("L2", "FBdv_00005338", "Larva — L2 (second instar)"),
    ("L3", "FBdv_00005339", "Larva — L3 (third instar)"),
    ("larva", "FBdv_00005336", "Larva — instar not stated"),
    ("pupa", "FBdv_00007001", "Pupa"),
    ("adult", "FBdv_00005369", "Adult"),
]
STAGE_OF_FBDV = {fbdv: key for key, fbdv, _ in STAGES}
ORDER = {key: i for i, (key, _, _) in enumerate(STAGES)}
SHORT = {"embryo": "Embryo", "L1": "L1 larva", "L2": "L2 larva", "L3": "L3 larva",
         "larva": "Larva", "pupa": "Pupa", "adult": "Adult"}

# Template channels: stage and region.
TEMPLATES = {
    "VFBc_00050000": ("L1", "CNS"),      # L1 larval CNS ssTEM
    "VFBc_00049000": ("L3", "CNS"),      # L3 CNS template, Wood2018
    "VFBc_00101567": ("adult", "Brain"),  # JRC2018Unisex
    "VFBc_00101384": ("adult", "Brain"),  # JRC_FlyEM_Hemibrain
    "VFBc_00017894": ("adult", "Brain"),  # JFRC2
    "VFBc_00030786": ("adult", "Brain"),  # Ito2014
    "VFBc_00100000": ("adult", "VNC"),    # Court2018 VNS
    "VFBc_00200000": ("adult", "VNC"),    # JRC2018UnisexVNC
    "VFBc_00110000": ("adult", "Head"),   # McKellar2020
    "VFBc_00120000": ("adult", "Leg"),    # Kuan2020 T1 leg
}
REGION_ORDER = ["CNS", "Brain", "VNC", "Head", "Leg"]

LIVE = "coalesce(ds.deprecated, [false]) <> [true] AND EXISTS { MATCH (ds)<-[:has_source]-() }"

Q_DATASETS = f"""
MATCH (ds:DataSet) WHERE {LIVE}
CALL {{
  WITH ds
  OPTIONAL MATCH (ds)<-[:has_source]-(:Individual)<-[:depicts]-(:Individual)-[:in_register_with]->(t:Template)
  WITH t LIMIT 5000
  RETURN collect(DISTINCT t.short_form) AS templates
}}
CALL {{
  WITH ds
  OPTIONAL MATCH (ds)<-[:has_source]-(:Sample)-[:existence_overlaps]->(:Class)
                 -[:SUBCLASSOF|substage_of*0..8]->(a:Class)
  WHERE a.short_form IN {sorted(STAGE_OF_FBDV)}
  RETURN collect(DISTINCT a.short_form) AS sample_stages
}}
RETURN ds.short_form AS id, ds.label AS label, templates, sample_stages,
       ds:hasScRNAseq AS scrnaseq, ds:hasBulkRNAseq AS bulk
"""

Q_TITLES = f"""
MATCH (ds:DataSet)-[:has_reference]->(p:pub) WHERE {LIVE}
RETURN ds.short_form AS id, collect(DISTINCT p.title)[0] AS title
"""

Q_SCRNASEQ = f"""
MATCH (ds:DataSet:hasScRNAseq) WHERE {LIVE}
OPTIONAL MATCH (c:Cluster)-[:has_source]->(ds)
RETURN ds.short_form AS id, count(DISTINCT c) AS clusters,
       toInteger(([] + ds.filtered_gene_count)[0]) AS genes
"""

Q_BULK = f"""
MATCH (ds:DataSet:hasBulkRNAseq) WHERE {LIVE}
MATCH (s:Sample)-[:has_source]->(ds)
WITH ds, count(DISTINCT s) AS samples, collect(s) AS ss
CALL {{
  WITH ss
  UNWIND ss AS s
  MATCH (s)-[:expresses]->(g:Gene)
  RETURN count(DISTINCT g) AS genes
}}
RETURN ds.short_form AS id, samples, genes, ([] + ds.expression_unit)[0] AS unit
"""


def run(query: str) -> list[dict]:
    r = requests.post(PDB, json={"statements": [{"statement": query}]}, timeout=600)
    r.raise_for_status()
    body = r.json()
    if body.get("errors"):
        raise RuntimeError(body["errors"])
    res = body["results"][0]
    return [dict(zip(res["columns"], row["row"])) for row in res["data"]]


def _clean(title):
    if isinstance(title, list):  # pdb keeps most properties as lists
        title = title[0] if title else ""
    return (title or "").strip().rstrip(".")


def stages_of(d: dict) -> list[str]:
    """Broad stages, earliest first; a stated instar replaces 'instar not stated'."""
    keys = {STAGE_OF_FBDV[f] for f in d["sample_stages"]}
    keys |= {TEMPLATES[t][0] for t in d["templates"] if t in TEMPLATES}
    if keys & {"L1", "L2", "L3"}:
        keys.discard("larva")
    return sorted(keys, key=ORDER.get)


def regions_of(d: dict) -> str:
    regions = {TEMPLATES[t][1] for t in d["templates"] if t in TEMPLATES}
    return ", ".join(r for r in REGION_ORDER if r in regions)


def kind_of(d: dict) -> str:
    if d["scrnaseq"]:
        return "scRNAseq"
    if d["bulk"]:
        return "Bulk RNA-seq"
    return "Imaging" if d["templates"] else ""


def stage_text(keys: list[str]) -> str:
    """'Pupa, adult' style: first capitalised, the rest lower case."""
    words = [SHORT[k] for k in keys]
    return ", ".join([words[0]] + [w[0].lower() + w[1:] for w in words[1:]]) if words else ""


def build() -> dict[str, object]:
    titles = {r["id"]: _clean(r["title"]) for r in run(Q_TITLES)}
    datasets = []
    for d in run(Q_DATASETS):
        keys = stages_of(d)
        datasets.append({
            "id": d["id"], "label": d["label"], "url": REPORT + d["id"],
            "kind": kind_of(d), "stages": keys, "stage": stage_text(keys),
            "regions": regions_of(d), "title": titles.get(d["id"], ""),
        })
    datasets.sort(key=lambda d: d["label"].lower())
    by_id = {d["id"]: d for d in datasets}

    summary = [{"key": key, "label": label,
                "count": sum(key in d["stages"] for d in datasets)}
               for key, _, label in STAGES]
    stages = {"total": len(datasets), "summary": [s for s in summary if s["count"]], "names": SHORT,
              "unstaged": [d for d in datasets if not d["stages"]],
              "by_stage": {key: [d for d in datasets if key in d["stages"]] for key, _, _ in STAGES}}

    scrnaseq = sorted(({**by_id[r["id"]], "clusters": r["clusters"], "genes": r["genes"]}
                       for r in run(Q_SCRNASEQ) if r["id"] in by_id),
                      key=lambda d: (-d["clusters"], d["label"]))
    bulk = sorted(({**by_id[r["id"]], "samples": r["samples"], "genes": r["genes"], "unit": r["unit"] or ""}
                   for r in run(Q_BULK) if r["id"] in by_id),
                  key=lambda d: (-d["samples"], d["label"]))
    return {"stages": stages, "scrnaseq": scrnaseq, "bulk_rnaseq": bulk}


def main() -> int:
    try:
        tables = build()
    except Exception as e:  # keep the committed tables rather than fail the site build
        print(f"dataset_tables: pdb query failed ({e}); keeping {OUT}", file=sys.stderr)
        return 0
    OUT.mkdir(parents=True, exist_ok=True)
    for name, data in tables.items():
        (OUT / f"{name}.json").write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n")
    print(f"dataset_tables: {tables['stages']['total']} datasets, {len(tables['scrnaseq'])} scRNAseq, "
          f"{len(tables['bulk_rnaseq'])} bulk RNA-seq -> {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
