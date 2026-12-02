---
title: "Datasets by developmental stage"
linkTitle: "Datasets by stage"
weight: 512
date: 2026-12-01
description: >
    Every VFB dataset grouped by developmental stage — embryo, larva (by instar),
    pupa and adult — with the number of datasets at each stage.
keywords: ["larval", "larva", "embryo", "embryonic", "pupa", "pupal", "adult", "instar", "L1", "L3", "developmental stage", "datasets"]
---

<img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Drosophila_melanogaster_life_cycle.jpg" alt="Drosophila melanogaster life cycle: egg, larval instars, pupa, adult" style="max-width:50%">

*Drosophila melanogaster* is holometabolous: it passes from egg through three larval
instars, pupates, and emerges as an adult -- the whole cycle takes about 10 days at
25°C. Image: [Allocca, Zola & Bellosta, 2018](https://doi.org/10.5772/intechopen.72832),
CC BY 3.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drosophila_melanogaster_life_cycle.jpg).

VFB's datasets are documented by [technique](/docs/data/em/) and by
[source](/docs/data/lm/) elsewhere on this site; this page groups them by the
developmental stage of the animal they came from, so a question like *"how many larval
datasets does VFB hold?"* has one place to look.

The tables on this page are generated from the VFB knowledge base each time the site is
built. They list every current dataset (`DataSet` entities, the same list `search_terms`
returns when filtered to `dataset`), leaving out deprecated versions and datasets with
nothing in them. The stage comes from the data:

- **Imaging datasets** (EM, light microscopy, split-GAL4 lines): the templates their
  images are registered to — the L1 larval CNS, the L3 larval CNS, or the adult
  brain, ventral nerve cord (VNC), head and leg templates. The Region column gives
  which of those templates.
- **Transcriptomic datasets** (scRNAseq and bulk RNA-seq): the developmental stages of
  their Samples.

A dataset whose images or Samples span several stages is listed under each of them, with
the others given under *Also at*.

{{< dataset-table set="stage-summary" >}}

## Embryo

Approximately 0–22 hours after egg laying, from fertilisation to hatching. VFB's
embryonic data is transcriptomic; there is no embryonic template to register images to.

{{< dataset-table set="stage" stage="embryo" >}}

## Larva

The larval period runs from hatching to pupariation and is divided into three instars —
L1, L2 and L3 — separated by moults. Anatomy differs enough between instars that a
"larval" dataset with no instar stated should not be assumed comparable to one that
states it, particularly for connectomic data.

### L1 (first instar)

The stage most larval EM connectomics is drawn from: the larval CNS is small enough for
a first-instar animal to be reconstructed at synaptic resolution in a single study. Most
imaging entries are single-paper EM reconstructions built on the `l1em` connectome
(Ohyama et al. 2015 and the studies that extended it) and registered to the L1 CNS
template.

{{< dataset-table set="stage" stage="L1" >}}

### L2 (second instar)

{{< dataset-table set="stage" stage="L2" >}}

### L3 (third instar)

The last and largest larval instar, imaged shortly before pupariation. VFB's L3 imaging
is registered to the Wood2018 L3 CNS template.

{{< dataset-table set="stage" stage="L3" >}}

### Larva (instar not stated)

Larval transcriptomic data whose Samples give no instar. Treat the instar as unknown
rather than assuming L1 or L3.

{{< dataset-table set="stage" stage="larva" >}}

## Pupa

Metamorphosis, from pupariation to eclosion, including the pharate adult. VFB's pupal
data is transcriptomic, mostly surveys of developing neurons; there is no pupal template
to register images to.

{{< dataset-table set="stage" stage="pupa" >}}

## Adult

VFB's largest holding: light-microscopy driver-line and split-GAL4 material from
FlyLight, VDRC, FlyCircuit and individual labs, the EM connectomes (FAFB, hemibrain,
MANC, BANC, male CNS and the per-paper datasets built on them) and the adult scRNAseq
and bulk RNA-seq datasets. Sex is usually stated for the EM connectomes (FAFB and
hemibrain are each a single traced female brain; MANC and male CNS are male) and
usually unstated for driver-line collections, which typically pool both sexes.

{{< dataset-table set="stage" stage="adult" >}}
