---
title: "Male CNS: the whole central nervous system of a male fly"
linkTitle: "Male CNS"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "male-CNS", "Brain", "VNC", "Ventral nerve cord"]
weight: 11
keywords: ["male CNS", "maleCNS", "MCNS", "male brain", "ventral nerve cord", "VNC", "whole CNS", "neuPrint"]
date: 2026-12-04
description: >
  The male CNS connectome (male-cns v1.0) on Virtual Fly Brain: a short film of the data, the neurons, connectivity and regions VFB holds, and how it relates to the other connectomes.
images: ["/images/connectomes/male-cns-v1.0.jpg"]
hosted_videos: ["male-cns-v1.0"]
---

The male CNS is a FIB-SEM reconstruction of the whole central nervous system of one adult male fly:
central brain, both optic lobes and the ventral nerve cord, with the neck connective intact
([Berg et al., 2026](https://doi.org/10.1016/j.cell.2026.08.015)). It is the largest connectome on VFB.

{{< vfb-video id="male-cns-v1.0" main="true" >}}

## At a glance

| | Male CNS v1.0 |
|---|---|
| Version in VFB | v1.0 |
| VFB symbol | `mc` |
| Covers | Whole CNS: central brain, optic lobes and ventral nerve cord |
| Specimen | Adult male, 5 days after eclosion, Canton-S G1 × *w<sup>1118</sup>* |
| Imaging | FIB-SEM |
| Reconstruction | Dense: automated segmentation, proofread |
| Neurons in VFB | 166,678 |
| Connections in VFB | 15,282,961 of two or more synapses, between 166,343 neurons |
| Regions with synapse counts | 396 |
| Aligned to | [JRC2018 Unisex](/docs/data/templates/) (brain) and [JRC2018 Unisex VNC](/docs/data/templates/) |
| Browse the source | [neuPrint](https://neuprint.janelia.org/?dataset=male-cns%3Av1.0&qt=findneurons) and [Codex](https://codex.flywire.ai/), linked from every neuron |
| Licence | CC BY 4.0 |

The paper reports about 166,700 neurons; VFB holds 166,678.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 17,918 | Bring signals in from the body and the sense organs |
| Ascending neurons | 1,862 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 1,384 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 815 | Drive the muscles |
| Visual neurons | 99,019 | Process what the eyes see |
| Intrinsic neurons | 45,680 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further.

The film draws a sample, not every neuron: up to 360 from each class, 2,160 of 166,678 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a mesh and a skeleton on the JRC2018 Unisex brain template, the JRC2018 Unisex VNC template, or both for neurons that run through the neck.
- **Neuron to neuron connectivity.** 15,282,961 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Neuron to region connectivity.** The male CNS has the most finely divided region set on VFB: brain and VNC neuropils, with antennal-lobe and protocerebral-bridge glomeruli, mushroom-body slices, fan-shaped-body layers, ellipsoid-body domains and optic-lobe layers. Its neurons have synapse counts in 396 regions. See
  [Neuropil Regions](/docs/data/em/neuropil-regions/) and [Region Connectivity](/docs/data/em/region-connectivity/).
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

The [optic lobe](/docs/data/em/optic-lobe/) connectome was traced from part of this same volume, so its
neurons are a subset of these and the two must not be added together. [MANC](/docs/data/em/manc/) is a different
male. For the same structures in a female, see [BANC](/docs/data/em/banc/).

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a body id; neuron labels read `Name (MaleCNS:<body id>)`. Use the `mc` symbol to include or exclude the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. The [male CNS download page](https://male-cns.janelia.org/download/) holds the bulk release. [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (Male CNS v1.0):

- Berg S, Beckett IR, Costa M, et al. (2026) Sexual dimorphism in the complete *Drosophila* male central nervous system connectome. *Cell* 189(18): 5504–5526.e15. [doi:10.1016/j.cell.2026.08.015](https://doi.org/10.1016/j.cell.2026.08.015)
