---
title: "L1 larva (CATMAID): the first-instar larval nervous system"
linkTitle: "L1 larva (CATMAID)"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "L1EM", "CATMAID", "Larva"]
weight: 17
date: 2026-12-04
description: >
  The manual CATMAID tracing of the first-instar larval CNS on Virtual Fly Brain: a short film of the data, and the neurons and connectivity VFB holds.
images: ["/images/connectomes/l1em-catmaid.jpg"]
hosted_videos: ["l1em-catmaid"]
---

The L1 dataset is a serial-section electron microscopy volume of the whole central nervous system of one
first-instar larva ([Ohyama et al., 2015](https://doi.org/10.1038/nature14297)), in which neurons have been traced
by hand in CATMAID over many studies. The connectome of its brain was completed in
[Winding et al. (2023)](https://doi.org/10.1126/science.add9330). VFB holds the published neurons, each attributed
to the paper that traced it, and hosts the CATMAID project itself at [L1EM CATMAID](/hosted/l1em-catmaid/).

{{< vfb-video id="l1em-catmaid" main="true" >}}

## At a glance

| | L1 larva (CATMAID) |
|---|---|
| Version in VFB | The published tracings: 26 datasets, one per paper |
| VFB symbol | `l1em` |
| Covers | Whole CNS volume: brain and ventral nerve cord. The brain is completely reconstructed; the nerve cord is traced in part |
| Specimen | First-instar female larva, 6 hours after hatching, Canton-S G1 [iso] × *w<sup>1118</sup>* [iso] 5905 |
| Imaging | Serial-section TEM |
| Reconstruction | Manual skeleton tracing |
| Neurons in VFB | 5,013 |
| Connections in VFB | 72,196 of two or more synapses, between 3,975 neurons |
| Regions with synapse counts | None |
| Aligned to | [L1 larval CNS](/docs/data/templates/) |
| Browse the source | [L1EM CATMAID](/hosted/l1em-catmaid/), hosted by VFB and linked from every neuron |
| Licence | CC BY 4.0 |

Winding et al. (2023) report 3,016 neurons in the larval brain. VFB's number also includes neurons traced in the nerve cord and elsewhere for other papers.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 534 | Bring signals in from the body and the sense organs |
| Ascending neurons | 49 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 366 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 120 | Drive the muscles |
| Visual neurons | 22 | Process what the eyes see |
| Intrinsic neurons | 3,922 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further. The film shows a class on its own only when it has at least 100 neurons, so the ascending neurons and visual neurons are drawn with the last group there.

The film draws a sample, not every neuron: up to 360 from each class, 1,200 of 5,013 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a skeleton on the L1 larval CNS template.
- **Neuron to neuron connectivity.** 72,196 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Regions.** VFB holds no region set for this dataset, so it has no neuron to region connectivity.
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

This is a larva, a different life stage from every other connectome on VFB, and its numbers are of a
different order: do not set them beside the adult counts. See
[How many neurons does a fly have?](/docs/concepts/neuron-counts/).

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a skeleton id; neuron labels read `Name (L1EM:<skeleton id>)`. Use the `l1em` symbol to include the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. The CATMAID instance gives access to the tracings and the EM stack: see [L1EM CATMAID](/hosted/l1em-catmaid/). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (L1 larva (CATMAID)):

- Winding M, Pedigo BD, Barnes CL, et al. (2023) The connectome of an insect brain. *Science* 379: eadd9330. [doi:10.1126/science.add9330](https://doi.org/10.1126/science.add9330)
- Ohyama T, Schneider-Mizell CM, Fetter RD, et al. (2015) A multilevel multimodal circuit enhances action selection in *Drosophila*. *Nature* 520: 633–639. [doi:10.1038/nature14297](https://doi.org/10.1038/nature14297)
- and the paper named on each neuron's dataset.
