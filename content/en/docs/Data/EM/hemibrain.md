---
title: "Hemibrain: the central brain of a female fly"
linkTitle: "Hemibrain"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "Hemibrain", "Brain"]
weight: 15
date: 2026-12-04
description: >
  The hemibrain connectome (v1.2.1) on Virtual Fly Brain: a short film of the data, the neurons, connectivity and regions VFB holds, and how it relates to FlyWire.
images: ["/images/connectomes/hemibrain-v1.2.1.jpg"]
hosted_videos: ["hemibrain-v1.2.1"]
---

The hemibrain is a FIB-SEM reconstruction of a large part of the central brain of one adult female fly
([Scheffer et al., 2020](https://doi.org/10.7554/eLife.57443)). Many of the central-brain cell type names used
across the connectomes come from it.

{{< vfb-video id="hemibrain-v1.2.1" main="true" >}}

## At a glance

| | Hemibrain v1.2.1 |
|---|---|
| Version in VFB | v1.2.1 |
| VFB symbol | `hb` |
| Covers | A portion of the central brain. Not a whole brain: see [How many neurons does a fly have?](/docs/concepts/neuron-counts/) |
| Specimen | Adult female, 5 days after eclosion, Canton-S G1 × *w<sup>1118</sup>* |
| Imaging | FIB-SEM |
| Reconstruction | Dense: automated segmentation, proofread |
| Neurons in VFB | 22,705 |
| Connections in VFB | 1,728,309 of two or more synapses, between 22,688 neurons |
| Regions with synapse counts | 218 |
| Aligned to | [JRC2018 Unisex](/docs/data/templates/), and the dataset's own JRC_FlyEM_Hemibrain template |
| Browse the source | [neuPrint](https://neuprint.janelia.org/?dataset=hemibrain%3Av1.2.1&qt=findneurons), linked from every neuron |
| Licence | CC BY 4.0 |

The paper gives about 25,000 neurons; VFB holds 22,705 from the v1.2.1 release.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 2,734 | Bring signals in from the body and the sense organs |
| Ascending neurons | 6 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 255 | Carry commands from the brain down to the nerve cord |
| Visual neurons | 3,845 | Process what the eyes see |
| Intrinsic neurons | 15,865 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further. The film shows a class on its own only when it has at least 100 neurons, so the ascending neurons are drawn with the last group there.

The film draws a sample, not every neuron: up to 360 from each class, 1,335 of 22,705 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a mesh and a skeleton on the JRC2018 Unisex brain template and on the hemibrain's own template.
- **Neuron to neuron connectivity.** 1,728,309 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Neuron to region connectivity.** The hemibrain's regions are its painted domains: brain neuropils with individual antennal-lobe and protocerebral-bridge glomeruli, mushroom-body lobe slices, fan-shaped-body layers and ellipsoid-body domains. Its neurons have synapse counts in 218 of them. The outlines are on the hemibrain's own template, so the film gives the count without drawing them. See
  [Neuropil Regions](/docs/data/em/neuropil-regions/) and [Region Connectivity](/docs/data/em/region-connectivity/).
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

The hemibrain covers adult female brain, as [FlyWire](/docs/data/em/flywire/) and the
[FAFB CATMAID tracing](/docs/data/em/fafb/) do, in a different animal. So that a connection is not counted
several times, VFB leaves `hb` and `fafb` out of cross-dataset connectivity queries by default. Include it
deliberately when comparing reconstructions. See [Connectivity data](/docs/data/connectivity/).

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a body id; neuron labels read `Name (FlyEM-HB:<body id>)`, so `FlyEM-HB` finds the neurons where `hemibrain` finds only the regions. Use the `hb` symbol to include the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. See the [hemibrain release page](https://dvid.io/blog/release-v1.2). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (Hemibrain v1.2.1):

- Scheffer LK, Xu CS, Januszewski M, et al. (2020) A connectome and analysis of the adult *Drosophila* central brain. *eLife* 9: e57443. [doi:10.7554/eLife.57443](https://doi.org/10.7554/eLife.57443)
