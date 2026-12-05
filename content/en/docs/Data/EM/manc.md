---
title: "MANC: the Male Adult Nerve Cord"
linkTitle: "MANC"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "MANC", "VNC", "Ventral nerve cord"]
weight: 14
keywords: ["MANC", "Male Adult Nerve Cord", "male nerve cord", "ventral nerve cord", "VNC", "neuPrint"]
date: 2026-12-04
description: >
  MANC (Male Adult Nerve Cord) v1.2.3 on Virtual Fly Brain: a short film of the data, the neurons, connectivity and regions VFB holds, and how it relates to the other nerve cord connectomes.
images: ["/images/connectomes/manc-v1.2.3.jpg"]
hosted_videos: ["manc-v1.2.3"]
---

MANC is a FIB-SEM reconstruction of the ventral nerve cord (VNC) of one adult male fly, with the neck
connective ([Takemura et al., 2024](https://doi.org/10.7554/eLife.97769.1)). Its systematic cell type names
(`IN07B049`, `DNg12`) are used by the other nerve cord datasets too.

{{< vfb-video id="manc-v1.2.3" main="true" >}}

## At a glance

| | MANC v1.2.3 |
|---|---|
| Version in VFB | v1.2.3 |
| VFB symbol | `mv` |
| Covers | Ventral nerve cord, plus the neck connective |
| Specimen | Adult male, 5 days after eclosion, Canton-S G1 × *w<sup>1118</sup>* |
| Imaging | FIB-SEM |
| Reconstruction | Dense: automated segmentation, proofread |
| Neurons in VFB | 23,665 |
| Connections in VFB | 3,105,275 of two or more synapses, between 23,617 neurons |
| Regions with synapse counts | 57 |
| Aligned to | [JRC2018 Unisex VNC](/docs/data/templates/) |
| Browse the source | [neuPrint](https://neuprint.janelia.org/?dataset=manc%3Av1.2.3&qt=findneurons) and [Codex](https://codex.flywire.ai/), linked from every neuron |
| Licence | CC BY 4.0 |

The paper gives roughly 23,000 neurons; VFB holds 23,665 from the v1.2.3 release. The paper is an eLife reviewed preprint.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 6,466 | Bring signals in from the body and the sense organs |
| Ascending neurons | 1,925 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 1,322 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 733 | Drive the muscles |
| Intrinsic neurons | 13,219 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further.

The film draws a sample, not every neuron: up to 360 from each class, 1,800 of 23,665 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a mesh and a skeleton on the JRC2018 Unisex VNC template.
- **Neuron to neuron connectivity.** 3,105,275 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Neuron to region connectivity.** MANC's regions are the VNC neuropils, tracts and nerves, sided where the structure is paired. Its neurons have synapse counts in 57 of them. See
  [Neuropil Regions](/docs/data/em/neuropil-regions/) and [Region Connectivity](/docs/data/em/region-connectivity/).
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

MANC is a different animal from the [male CNS](/docs/data/em/male-cns/), which also contains a male nerve
cord, and from the female nerve cords in [FANC](/docs/data/em/fanc/) and [BANC](/docs/data/em/banc/). The shared
cell type names are what let a type be followed across all four.

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a body id; neuron labels read `Name (MANC:<body id>)`. Use the `mv` symbol to include or exclude the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. Flat files are in the public bucket described on the [Janelia MANC page](https://www.janelia.org/manc-connectome). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (MANC v1.2.3):

- Takemura S, Hayworth KJ, Huang GB, et al. (2024) A connectome of the male *Drosophila* ventral nerve cord. *eLife* 13: RP97769. [doi:10.7554/eLife.97769.1](https://doi.org/10.7554/eLife.97769.1)
