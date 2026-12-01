---
title: "Bulk RNA-seq of driver-sorted cells"
linkTitle: "Bulk RNA-seq Data"
weight: 511
date: 2026-12-01
description: >
    Transcriptomes of cells sorted by a driver line's expression, linked to the driver and
    the cell type it labels.
keywords: ["bulk RNA-seq", "TAPIN-seq", "INTACT", "FACS", "driver line", "split-GAL4", "transcriptome", "gene expression"]
---

Some studies sequence a population of cells picked out by a driver line: the driver
labels the cells (for example a split-GAL4 line driving a nuclear tag), and the labelled
cells or nuclei are sorted by FACS, by hand or by affinity purification and sequenced
together. VFB links each of these samples to the driver's expression pattern and, where
the authors name it, to the cell type the driver labels, so that a driver line or a cell
type leads to its transcriptome.

VFB curates these datasets itself, in
[vfb-EPseq-ontology](https://github.com/VirtualFlyBrain/vfb-EPseq-ontology), with the
same conventions as its [scRNAseq data](/docs/data/scrnaseq/).

## What a sample holds

Each **Sample** is one sorted population of cells, with:

- the **driver** whose expression pattern it was sorted by;
- the **cell type** it is composed primarily of, where the authors give one. A driver can
  label more than one cell type, so this is the authors' typing of the sorted cells;
- the dissected **tissue**, the developmental **stage** and, unless the flies were of
  mixed sexes, the **sex**;
- the **genes** it expresses, each with an expression level.

The expression level is the authors' TPM (transcripts per million), or counts per million
(CPM) computed from the authors' counts where they give only counts. Each dataset's unit
is shown with its levels. Levels compare within a dataset, not across datasets. Genes
with a level of 0 are not loaded, so a gene missing from a sample was not detected there.

## Finding samples and genes

- From a **driver line's expression pattern**: `Bulk RNA-seq samples of…`.
- From a **cell type**: `Bulk RNA-seq samples of…`, including samples of its subtypes.
  A cell type with scRNAseq clusters as well also offers `scRNAseq data for…`.
- From a **gene**: `Bulk RNA-seq samples expressing…`, highest level first.
- From a **sample**: `Genes expressed in…`, highest level first.
- From a **dataset**: `Samples in…`.

See the [Queries Reference](/docs/website-features/queries/#bulk-rna-seq-of-driver-sorted-cells).

## Datasets

Ordered by number of samples. Genes are those detected (level above 0) in at least one
sample. The table is generated from the VFB knowledge base each time the site is built.

{{< dataset-table set="bulk_rnaseq" >}}
