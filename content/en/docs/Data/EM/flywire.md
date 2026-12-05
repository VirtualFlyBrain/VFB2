---
title: "FAFB (FlyWire): the whole brain of a female fly"
linkTitle: "FAFB (FlyWire)"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "FlyWire", "FAFB", "Brain"]
weight: 13
keywords: ["FAFB", "Full Adult Fly Brain", "FlyWire", "Codex", "female brain", "whole brain", "v783"]
date: 2026-12-04
description: >
  The FlyWire connectome of the FAFB brain (v783) on Virtual Fly Brain: a short film of the data, the neurons, connectivity and regions VFB holds, and how it relates to hemibrain and the FAFB CATMAID tracing.
images: ["/images/connectomes/flywire-v783.jpg"]
hosted_videos: ["flywire-v783"]
---

FlyWire is the dense, proofread reconstruction of FAFB, the Full Adult Fly Brain: a serial-section electron
microscopy volume of the whole brain of one adult female ([Zheng et al., 2018](https://doi.org/10.1016/j.cell.2018.06.019)).
The connectome and its annotation are described in [Dorkenwald et al. (2024)](https://doi.org/10.1038/s41586-024-07558-y)
and [Schlegel et al. (2024)](https://doi.org/10.1038/s41586-024-07686-5).

{{< vfb-video id="flywire-v783" main="true" >}}

## At a glance

| | FlyWire v783 |
|---|---|
| Version in VFB | v783 |
| VFB symbol | `fw` |
| Covers | Whole brain, both optic lobes included. The ventral nerve cord is not part of the volume |
| Specimen | Adult female, 7 days after eclosion, [iso] *w<sup>1118</sup>* × [iso] Canton-S G1 |
| Imaging | Serial-section TEM |
| Reconstruction | Dense: automated segmentation, proofread by the FlyWire community |
| Neurons in VFB | 139,255 |
| Connections in VFB | 7,595,967 of two or more synapses, between 137,582 neurons |
| Regions with synapse counts | 78 |
| Aligned to | [JRC2018 Unisex](/docs/data/templates/) |
| Browse the source | [Codex](https://codex.flywire.ai/?data_version=783), linked from every neuron |
| Licence | FlyWire releases its data under CC BY-NC 4.0 ([citing guidelines](https://flywire.ai/guidelines)), which is the licence VFB records for the dataset. The v783 connectivity files on Zenodo carry CC BY 4.0. |

This is the count in the paper: VFB holds every neuron of the v783 release.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 16,914 | Bring signals in from the body and the sense organs |
| Ascending neurons | 2,322 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 1,313 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 104 | Drive the muscles |
| Visual neurons | 85,683 | Process what the eyes see |
| Intrinsic neurons | 32,919 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further.

The film draws a sample, not every neuron: up to 360 from each class, 1,904 of 139,255 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a mesh and a skeleton on the JRC2018 Unisex brain template.
- **Neuron to neuron connectivity.** 7,595,967 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Neuron to region connectivity.** FlyWire assigns synapses to 78 brain neuropils, most of them as a left and a right region. Its neurons have synapse counts in all 78. See
  [Neuropil Regions](/docs/data/em/neuropil-regions/) and [Region Connectivity](/docs/data/em/region-connectivity/).
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

FlyWire, the [FAFB CATMAID tracing](/docs/data/em/fafb/) and the [hemibrain](/docs/data/em/hemibrain/) all
cover adult female brain; the first two are the same animal. A connection found in more than one of them is one
connection reported several times, so VFB leaves `hb` and `fafb` out of cross-dataset connectivity queries by
default and keeps FlyWire as the adult female brain. See [Connectivity data](/docs/data/connectivity/).

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a FlyWire root id; neuron labels read `Name (FlyWire:<root id>)`. Use the `fw` symbol to include or exclude the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. The v783 connectivity files are on [Zenodo](https://zenodo.org/records/10676866). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (FlyWire v783):

- Dorkenwald S, Matsliah A, Sterling AR, et al. (2024) Neuronal wiring diagram of an adult brain. *Nature* 634: 124–138. [doi:10.1038/s41586-024-07558-y](https://doi.org/10.1038/s41586-024-07558-y)
- Schlegel P, Yin Y, Bates AS, et al. (2024) Whole-brain annotation and multi-connectome cell typing of *Drosophila*. *Nature* 634: 139–152. [doi:10.1038/s41586-024-07686-5](https://doi.org/10.1038/s41586-024-07686-5)
- Zheng Z, Lauritzen JS, Perlman E, et al. (2018) A complete electron microscopy volume of the brain of adult *Drosophila melanogaster*. *Cell* 174(3): 730–743.e22. [doi:10.1016/j.cell.2018.06.019](https://doi.org/10.1016/j.cell.2018.06.019)
