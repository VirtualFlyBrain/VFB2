---
title: "BANC: the Brain And Nerve Cord connectome"
linkTitle: "BANC"
categories: ["overview","help"]
tags: ["EM", "Connectomics", "DataSet", "BANC", "Brain", "VNC", "Ventral nerve cord"]
weight: 10
keywords: ["BANC", "Brain And Nerve Cord", "ventral nerve cord", "VNC", "female CNS", "whole CNS", "Codex"]
date: 2026-12-04
description: >
  BANC (Brain And Nerve Cord) v888 on Virtual Fly Brain: a short film of the data, the neurons, connectivity and regions VFB holds, and how it relates to the other connectomes.
images: ["/images/connectomes/banc-v888.jpg"]
hosted_videos: ["banc-v888"]
---

BANC is a serial-section electron microscopy reconstruction of the brain and the ventral nerve cord
(VNC) of one adult female fly, brain and cord in one piece
([Bates et al., 2026](https://doi.org/10.1038/s41586-026-10735-w)). With the [male CNS](/docs/data/em/male-cns/)
it is one of two adult connectomes on VFB that cover a whole central nervous system in a single animal.

{{< vfb-video id="banc-v888" main="true" >}}

## At a glance

| | BANC v888 |
|---|---|
| Version in VFB | v888 |
| VFB symbol | `BANC` |
| Covers | Brain and ventral nerve cord of one animal. The lamina and the ocellar ganglion are absent |
| Specimen | Adult female, 5–6 days after eclosion, F1 of *w<sup>1118</sup>* × Canton-S |
| Imaging | Serial-section TEM (GridTape) |
| Reconstruction | Dense: automated segmentation, proofread |
| Neurons in VFB | 145,943 |
| Connections in VFB | 5,478,979 of two or more synapses, between 144,692 neurons |
| Regions with synapse counts | 86 |
| Aligned to | [JRC2018 Unisex](/docs/data/templates/) (brain) and [JRC2018 Unisex VNC](/docs/data/templates/) |
| Browse the source | [Codex](https://codex.flywire.ai/?dataset=banc&data_version=888), linked from every neuron |
| Licence | CC BY 4.0 |

The paper reports 155,916 neurons; VFB holds 145,943 from the v888 release. See [How many neurons does a fly have?](/docs/concepts/neuron-counts/) for why such counts differ.

## Neuron classes

The film shows the neurons one broad class at a time. These are the classes and how many neurons VFB holds in each:

| Class | Neurons in VFB | What it is |
|---|---|---|
| Sensory neurons | 16,539 | Bring signals in from the body and the sense organs |
| Ascending neurons | 1,865 | Carry signals from the nerve cord up to the brain |
| Descending neurons | 1,334 | Carry commands from the brain down to the nerve cord |
| Motor neurons | 810 | Drive the muscles |
| Visual neurons | 80,247 | Process what the eyes see |
| Intrinsic neurons | 45,148 | Local circuits, and any neuron not in the classes above |

These classes are VFB's own grouping, the same rule for every connectome, first match wins: a neuron is
*motor* or *sensory* if VFB labels it so; *descending* or *ascending* if its cell type is a kind of descending or
ascending neuron in the Drosophila Anatomy Ontology; *visual* if it belongs to the visual
system; and *intrinsic* otherwise. The last group therefore includes every neuron whose type has not been
resolved further.

The film draws a sample, not every neuron: up to 360 from each class, 2,160 of 145,943 in all, picked at random.

## What VFB holds

- **Images.** Each neuron has a mesh and a skeleton on the JRC2018 Unisex brain template, the JRC2018 Unisex VNC template, or both for neurons that run through the neck.
- **Neuron to neuron connectivity.** 5,478,979 connections of two or more synapses, the threshold VFB
  uses for every connectome. See [Connectivity data](/docs/data/connectivity/) for what an edge means and how to
  query it.
- **Neuron to region connectivity.** BANC's region outlines are the brain neuropils and antennal-lobe glomeruli, with the VNC neuropils, tracts and nerves, warped into BANC space. Its neurons have synapse counts in 86 of them. See
  [Neuropil Regions](/docs/data/em/neuropil-regions/) and [Region Connectivity](/docs/data/em/region-connectivity/).
- **Cell types.** Each neuron is typed against the Drosophila Anatomy Ontology as far as its annotation allows, which
  is what lets one query run across connectomes.

## How it relates to the other connectomes

BANC is a different animal from every other connectome here. It covers the same structures as
[FlyWire](/docs/data/em/flywire/) (female brain) and [FANC](/docs/data/em/fanc/) (female nerve cord) together, and
as the [male CNS](/docs/data/em/male-cns/) in the other sex, which makes it the dataset to use for a neuron's whole
course between brain and cord in a female.

The full list, with versions and the symbols used in queries, is on the [EM data](/docs/data/em/) page.

## Opening it

Search VFB for a cell type or a BANC root id; neuron labels carry `BANC_888:<root id>`. Use the `BANC` symbol to include or exclude the dataset in a connectivity query. The source ids of a release are not stable between versions: see
[Dataset Versions and Deprecation](/docs/data/em/versioning/).

To get the data in bulk, go to the source. A citable static release is on [Harvard Dataverse](https://doi.org/10.7910/DVN/7WTH1N). [Downloading connectomes](/docs/data/download-connectomes/)
covers every dataset.

## How to cite

Cite the dataset paper and state the version (BANC v888):

- Bates AS, Phelps JS, Kim M, et al. (2026) Distributed control circuits across a brain-and-cord connectome. *Nature*. [doi:10.1038/s41586-026-10735-w](https://doi.org/10.1038/s41586-026-10735-w)
