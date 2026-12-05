---
title: "FANC: the Female Adult Nerve Cord"
linkTitle: "FANC"
categories: ["overview","help"]
tags: ["EM","Connectomics","DataSet","FANC","VNC","Ventral nerve cord","CATMAID"]
weight: 18
keywords: ["FANC", "FANC v1816", "v1816", "Female Adult Nerve Cord", "female nerve cord", "ventral nerve cord", "VNC", "CAVE", "NeuroGlass", "CATMAID"]
date: 2026-12-04
description: >
  The Female Adult Nerve Cord (FANC) on Virtual Fly Brain: the automated reconstruction (CAVE snapshot v1816) with its cell types, images, connectivity and regions, and how it relates to the earlier manual CATMAID tracing of the same nerve cord.
images: ["/images/connectomes/fanc-v1816.jpg"]
hosted_videos: ["fanc-v1816", "fanc-catmaid"]
---

FANC is a serial-section electron microscopy volume of the ventral nerve cord (VNC) of one
adult female fly ([Phelps et al., 2021](https://doi.org/10.1016/j.cell.2020.12.013)). VFB
holds two reconstructions of it:

| | FANC v1816 | FANC (CATMAID) |
|---|---|---|
| How it was made | Automated segmentation, proofread by the FANC community in CAVE ([Azevedo et al., 2024](https://doi.org/10.1038/s41586-024-07389-x)) | Manual skeleton tracing in CATMAID ([Phelps et al., 2021](https://doi.org/10.1016/j.cell.2020.12.013)) |
| Cells in VFB | 20,036 neurons and 1,969 glia | 2,029 neurons |
| Shown as | Neuron meshes and skeletons, or the cell's nucleus | Skeletons |
| Connectivity in VFB | Neuron to neuron, and neuron to region | None |
| VFB dataset | `FANC1816` (symbol `FANC`) | `Maniates_Selvin2020` |
| Where to browse the source | [NeuroGlass](https://vfb.neuroglass.io/), linked from every cell | [FANC CATMAID](/hosted/fanc-catmaid/), hosted by VFB |

**The two are the same nerve cord.** The neurons traced in CATMAID are in the v1816
segmentation too, so adding the two neuron counts together counts those cells twice. Use
v1816 for connectivity and for anything that needs the whole cord; the CATMAID tracing is
the record behind the 2021 paper and stays available as it was. VFB does not yet link a
CATMAID skeleton to its v1816 segment.

## FANC v1816

{{< vfb-video id="fanc-v1816" main="true" >}}

The version is a CAVE materialisation: snapshot 1816 of the proofread segmentation, published
by the Lee lab in the public bucket `gs://lee-lab_female-adult-nerve-cord` under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). VFB loads every annotated cell in
that snapshot.

### Cells and cell types

Each cell is labelled `Name (FANC1816:<root id>)`, where the name is the most specific
annotation the FANC community has given it: a cell type, a motor or sensory subtype, a
hemilineage, ascending or descending, or its broad class.

- **Cell types.** 3,681 neurons carry a cell type name that maps to a term in the
  Drosophila Anatomy Ontology, mostly the MANC-style names (`IN07B049`, `DNg12`) shared with
  the male nerve cord. Names with no term yet are kept in the cell's comment and the cell is
  typed by its class until one is added.
- **Hemilineage.** 9,052 neurons are also typed by hemilineage.
- **Soma position.** Side and neuromere are recorded where FANC annotates them.
- **Proofreading.** Every cell's comment carries one of `proofread:second pass` (1,750
  cells), `proofread:first pass` (6,590) or `proofread:no` (13,665). VFB loads cells at all
  three levels; check the comment before relying on a single neuron's morphology or partners.
- **Papers.** Where FANC attributes a neuron to a publication, that paper is the reference
  on its cell type.
- **Glia.** The 1,969 glia are each identified from a nucleus. Their processes are not
  proofread, so they have no connectivity and are shown by the nucleus alone.

### Neuron classes

The film above shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds
in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 3,829 | Bring signals in from the body and the sense organs |
| Ascending neurons | 1,810 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 1,338 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 532 | Drive the muscles |
| Intrinsic neurons | 12,527 | Local circuits, and any neuron not in the classes above |

For FANC the classes follow its own annotations: the primary class for motor and sensory neurons, then the
ascending or descending projection pattern. The film draws a sample, not every neuron: up to 360 from each class
that has a v1816 mesh, 1,652 of 20,036 in all, picked at random.

### Images

All images are on the [JRC2018 Unisex VNC](/docs/data/templates/) template.

| Image | Cells | What it shows |
|---|---|---|
| Neuron mesh and skeleton | 7,149 | The v1816 mesh from FANC's public mesh layer, with a skeleton derived from it |
| Nucleus | 11,898 | The cell's nucleus, for glia and for neurons with no v1816 mesh in the public layer |
| None | 2,958 | Mostly sensory axons, which have no cell body in the cord |

The alignment covers the nerve cord, not the neck connective, so the part of a descending or
ascending neuron that lies anterior to the cord is left out of its image. A cell shown by its
nucleus says so in its comment.

### Connectivity

- **Neuron to neuron.** 893,707 connections of two or more synapses between 17,670 neurons,
  the same threshold as VFB's other connectomes. See
  [Connectivity data](/docs/data/connectivity/).
- **Neuron to region.** Each neuron's input and output synapses per region, and its
  whole-neuron totals. See [Region Connectivity](/docs/data/em/region-connectivity/).

FANC assigns each synapse to a left or right neuropil or tract, 42 regions in all. Its region
outlines are the VNC neuropils and tracts of
[Court et al. (2020)](https://doi.org/10.1016/j.neuron.2020.08.005) and are not split by
side, so VFB shows each FANC region as the left or right half of the matching template
domain, cut at the midline. See [Neuropil Regions](/docs/data/em/neuropil-regions/).

### Opening it

Search VFB for a cell type or a FANC root id, and use the `FANC` symbol to include or
exclude the dataset in a connectivity query. Each cell's term page links out to two NeuroGlass views of the source data: the
whole cord with that neuron selected, and the same view centred on the cell.

## FANC (CATMAID)

{{< vfb-video id="fanc-catmaid" >}}

The manual tracing behind Phelps et al. (2021): 2,029 neurons, of which 1,279 are motor
neurons and 699 sensory neurons, as skeletons on the JRC2018 Unisex VNC template. VFB hosts the
CATMAID project itself, with the original EM stack and the tracings, at
[FANC CATMAID](/hosted/fanc-catmaid/); that page covers access, the API and the public token.

These neurons carry no connectivity in VFB. Their labels end `(FANC:<skeleton id>)`, which
tells them apart from the `(FANC1816:<root id>)` cells above.

## The specimen

One adult female, 1–2 days after eclosion, genotype
*y,w/w<sup>1118</sup>; +; P{VT025718-Gal4}attP2/P{pBI-UASC–3×MYC–sbAPEX2–dlg-S97}18*
([Phelps et al., 2021](https://doi.org/10.1016/j.cell.2020.12.013)). FANC is a different
animal from the male nerve cord ([MANC](/docs/data/em/manc/)) and from the female brain and nerve cord
([BANC](/docs/data/em/banc/)).

## How to cite

Cite the dataset papers, and the paper named on any neuron you use:

- Phelps JS, Hildebrand DGC, Graham BJ, et al. (2021) Reconstruction of motor control
  circuits in adult *Drosophila* using automated transmission electron microscopy. *Cell*
  184(3): 759–774.e18. [doi:10.1016/j.cell.2020.12.013](https://doi.org/10.1016/j.cell.2020.12.013)
- Azevedo A, Lesser E, Phelps JS, Mark B, et al. (2024) Connectomic reconstruction of a
  female *Drosophila* ventral nerve cord. *Nature* 631: 360–368.
  [doi:10.1038/s41586-024-07389-x](https://doi.org/10.1038/s41586-024-07389-x)

State the version (`FANC v1816`): root ids change between snapshots. See
[Dataset Versions and Deprecation](/docs/data/em/versioning/).
