---
title: "Split-GAL4 lines by publication"
linkTitle: "Split-GAL4 by publication"
categories: ["overview","help"]
tags: ["Split","Expression_pattern","transgene","FlyLight","Janelia","dataset"]
weight: 530
keywords: ["split-GAL4", "driver lines", "hemidriver", "FlyLight", "cell type specific driver", "expression pattern"]
date: 2026-12-08
description: >
  The 271,716 split-GAL4 images on Virtual Fly Brain, publication by publication: a short film, and a page for each of the seven studies with most images.
images: ["/images/expression/split-gal4-by-publication.jpg"]
hosted_videos: ["split-gal4-by-publication"]
---

A [split-GAL4 line](/docs/concepts/splits/) labels only the cells where both of its two half-drivers are active, so
a line can be made for one cell type. Lines are made study by study, and each study goes after one part of the
nervous system. Shown together, all 271,716 images fill the brain and nerve cord. Shown one publication at a
time, each has a pattern of its own.

{{< vfb-video id="split-gal4-by-publication" main="true" >}}

## The publications

VFB holds split-GAL4 images from 77 publications (86 datasets). The seven with most images, after the
largest collection, each have a page.

| Publication | Lines made for | Driver lines | Images | Signal concentrated in |
|---|---|---|---|---|
| [Shuai et al. 2025](/docs/data/lm/split-gal4/shuai-2025/) | The learning circuits around the mushroom body | 713 | 9,659 | antennal lobe |
| [Nern et al. 2025](/docs/data/lm/split-gal4/nern-2025/) | Cell types of the optic lobes | 319 | 7,317 | medulla, lobula, lobula plate |
| [Namiki et al. 2018](/docs/data/lm/split-gal4/namiki-2018/) | Descending neurons | 185 | 6,034 | gnathal ganglion, superior posterior slope, inferior posterior slope |
| [Wolff et al. 2025](/docs/data/lm/split-gal4/wolff-2025/) | Cell types of the central complex | 491 | 5,471 | fan-shaped body, ellipsoid body |
| [Aso et al. 2014](/docs/data/lm/split-gal4/aso-2014/) | Neurons of the mushroom body | 95 | 5,171 | mushroom body gamma-lobe, crepine, mushroom body beta'-lobe |
| [Ehrhardt et al. 2023](/docs/data/lm/split-gal4/ehrhardt-2023/) | Wing circuits of the ventral nerve cord | 197 | 5,017 | wing neuropil, pedunculus of adult mushroom body |
| [Dolan et al. 2019](/docs/data/lm/split-gal4/dolan-2019/) | Neurons of the lateral horn | 113 | 4,604 | lateral horn, superior lateral protocerebrum |
| Meissner et al. 2025 and 69 smaller studies | Cell types across the whole nervous system | | 228,443 | |

The largest collection is the FlyLight split-GAL4 resource ([Meissner et al., 2025](https://doi.org/10.7554/eLife.98405)),
which covers cell types across the brain and nerve cord. It and the smaller studies are listed, dataset by
dataset, on [Expression datasets](/docs/data/lm/expression-datasets/).

## How to read the pages

Each publication page gives the paper, what VFB holds from it, a short clip of its images, and two kinds of keyword:

- **Where the signal is.** Regions computed from the images: the painted regions of the template that hold an
  excess of that publication's signal. It is a measure of where labelled cells have their processes.
- **What curators have recorded.** Expression annotations from the literature: the cell types and regions each
  line has been reported to label. Coverage differs a great deal between publications, and a line with no
  annotation has not been shown to label nothing.

In the film and the clips an image is drawn as points where its signal is, up to 240 images per publication.
