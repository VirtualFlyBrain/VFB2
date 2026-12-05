---
title: "FAFB (CATMAID): hand-traced neurons of the female fly brain"
linkTitle: "FAFB (CATMAID)"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "FAFB", "CATMAID", "Brain"]
weight: 16
keywords: ["FAFB", "Full Adult Fly Brain", "CATMAID", "manual tracing"]
date: 2026-12-04
description: >
  The manual CATMAID tracing of the FAFB brain on Virtual Fly Brain: a short film of the data, the neurons and connectivity VFB holds, and how it relates to FlyWire.
images: ["/images/connectomes/fafb-catmaid.jpg"]
hosted_videos: ["fafb-catmaid"]
---

{{< alert title="Looking for the whole FAFB connectome?" >}}This page is the hand tracing in CATMAID: a few thousand chosen neurons. The complete reconstruction of the same brain, with every neuron and its connectivity, is [FAFB (FlyWire)](/docs/data/em/flywire/).{{< /alert >}}

FAFB is the Full Adult Fly Brain: a serial-section electron microscopy volume of the whole brain of one
adult female ([Zheng et al., 2018](https://doi.org/10.1016/j.cell.2018.06.019)). Before the volume was segmented
automatically, neurons were traced in it by hand in CATMAID, circuit by circuit, by many labs. VFB holds the
published tracings, each attributed to the paper that traced it, and hosts the CATMAID project itself at
[FAFB CATMAID](/hosted/fafb-catmaid/).

{{< vfb-video id="fafb-catmaid" main="true" >}}

## At a glance

| | FAFB (CATMAID) |
|---|---|
| Version in VFB | The published tracings: 26 datasets, one per paper |
| VFB symbol | `fafb` |
| Covers | Whole brain volume; the neurons traced are a small part of it |
| Specimen | Adult female, 7 days after eclosion, [iso] *w<sup>1118</sup>* × [iso] Canton-S G1 |
| Imaging | Serial-section TEM |
| Reconstruction | Sparse: manual skeleton tracing |
| Neurons in VFB | 5,599 |
| Connections in VFB | 35,542 of two or more synapses, between 4,456 neurons |
| Regions with synapse counts | None |
| Aligned to | [JRC2018 Unisex](/docs/data/templates/) |
| Browse the source | [FAFB CATMAID](/hosted/fafb-catmaid/), hosted by VFB and linked from every neuron |
| Licence | CC BY 4.0 |

This is not a census of the brain: it is the set of neurons people chose to trace and publish.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 613 | Bring signals in from the body and the sense organs |
| Ascending neurons | 13 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 23 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 5 | Drive the muscles |
| Visual neurons | 1,637 | Process what the eyes see |
| Intrinsic neurons | 3,308 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further. The film shows a class on its own only when it has at least 100 neurons, so the ascending neurons and descending neurons and motor neurons are drawn with the last group there.

The film draws a sample, not every neuron: up to 360 from each class, 1,080 of 5,599 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a skeleton on the JRC2018 Unisex brain template.
- **Neuron to neuron connectivity.** 35,542 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Regions.** VFB holds no region set for this dataset, so it has no neuron to region connectivity.
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

[FlyWire](/docs/data/em/flywire/) is the dense reconstruction of this same brain, so the neurons traced here are
in FlyWire too. VFB leaves `fafb` and `hb` out of cross-dataset connectivity queries by default for that reason.
The CATMAID tracings remain the record behind the papers that used them. See
[Connectivity data](/docs/data/connectivity/).

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a skeleton id; neuron labels read `Name (FAFB:<skeleton id>)`. Use the `fafb` symbol to include the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. The CATMAID instance gives access to the tracings and the EM stack: see [FAFB CATMAID](/hosted/fafb-catmaid/). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (FAFB (CATMAID)):

- Zheng Z, Lauritzen JS, Perlman E, et al. (2018) A complete electron microscopy volume of the brain of adult *Drosophila melanogaster*. *Cell* 174(3): 730–743.e22. [doi:10.1016/j.cell.2018.06.019](https://doi.org/10.1016/j.cell.2018.06.019)
- and the paper named on each neuron's dataset.
