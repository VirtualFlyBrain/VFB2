---
title: "Optic lobe: the visual system of a male fly"
linkTitle: "Optic lobe"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "Optic lobe", "Visual system"]
weight: 12
date: 2026-12-04
description: >
  The male optic lobe connectome (optic-lobe v1.0.1) on Virtual Fly Brain: a short film of the data, the neurons, connectivity and regions VFB holds, and how it relates to the male CNS.
images: ["/images/connectomes/optic-lobe-v1.0.1.jpg"]
hosted_videos: ["optic-lobe-v1.0.1"]
---

The optic lobe connectome is a FIB-SEM reconstruction of the right optic lobe of one adult male fly
([Nern et al., 2025](https://doi.org/10.1038/s41586-025-08746-0)). It is an inventory of a complete visual system,
with 732 cell types described in the paper.

{{< vfb-video id="optic-lobe-v1.0.1" main="true" >}}

## At a glance

| | Optic lobe v1.0.1 |
|---|---|
| Version in VFB | v1.0.1 |
| VFB symbol | `ol` |
| Covers | Right optic lobe. The lamina is incomplete and the central brain is not proofread |
| Specimen | Adult male, 5 days after eclosion, Canton-S G1 × *w<sup>1118</sup>* |
| Imaging | FIB-SEM |
| Reconstruction | Dense: automated segmentation, proofread |
| Neurons in VFB | 53,402 |
| Connections in VFB | 3,957,844 of two or more synapses, between 53,262 neurons |
| Regions with synapse counts | 103 |
| Aligned to | [JRC2018 Unisex](/docs/data/templates/) |
| Browse the source | [neuPrint](https://neuprint.janelia.org/?dataset=optic-lobe%3Av1.0.1&qt=findneurons) and [Codex](https://codex.flywire.ai/), linked from every neuron |
| Licence | CC BY 4.0 |

The paper reports about 53,000 neurons; VFB holds 53,402.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 3,440 | Bring signals in from the body and the sense organs |
| Descending neurons | 31 | Carry commands from the brain down to the nerve cord |
| Visual neurons | 49,619 | Process what the eyes see |
| Intrinsic neurons | 312 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further. The film shows a class on its own only when it has at least 100 neurons, so the descending neurons are drawn with the last group there.

The film draws a sample, not every neuron: up to 360 from each class, 1,063 of 53,402 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a mesh and a skeleton on the JRC2018 Unisex brain template.
- **Neuron to neuron connectivity.** 3,957,844 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Neuron to region connectivity.** The regions are the optic-lobe neuropils and their layers (medulla, lobula and lobula plate layers), plus the central-brain neuropils the visual projection neurons reach. Its neurons have synapse counts in 103 regions. See
  [Neuropil Regions](/docs/data/em/neuropil-regions/) and [Region Connectivity](/docs/data/em/region-connectivity/).
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

This is the same animal as the [male CNS](/docs/data/em/male-cns/): the optic lobe was traced first from
part of that volume, and its neurons are a subset of the male CNS neurons. Count one or the other, not both.
[FlyWire](/docs/data/em/flywire/) and [BANC](/docs/data/em/banc/) have both optic lobes of a female.

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a body id; neuron labels read `Name (JRC_OpticLobe:<body id>)`. Use the `ol` symbol to include or exclude the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. Flat files are in the public bucket described on the [Janelia optic lobe page](https://www.janelia.org/project-team/flyem/optic-lobe). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (Optic lobe v1.0.1):

- Nern A, Loesche F, Takemura S, et al. (2025) Connectome-driven neural inventory of a complete visual system. *Nature* 641: 1225–1237. [doi:10.1038/s41586-025-08746-0](https://doi.org/10.1038/s41586-025-08746-0)
