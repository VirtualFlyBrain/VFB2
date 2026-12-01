---
title: "Single Cell RNA Sequencing Data"
linkTitle: "scRNAseq Data"
weight: 510
date: 2026-08-15
description: >
    scRNAseq Data available on Virtual Fly Brain.

---

VFB integrates single-cell and single-nucleus RNA sequencing data by connecting it to
anatomy: each cluster from a published study is annotated with the Drosophila Anatomy
Ontology term for the cell type it corresponds to, so that a query for a cell type
returns its transcriptomic clusters alongside its images and connectivity. The
sequencing itself is not VFB's; the anatomical annotation and the cross-linking are.

{{< vfb-figures set="scrnaseq" >}}

VFB curates these datasets itself, in
[vfb-scRNAseq](https://github.com/VirtualFlyBrain/vfb-scRNAseq). For each study, the
clusters are the authors' own, taken with their cell-type annotations from GEO,
ArrayExpress, the paper or the authors' published analysis, and each cluster is mapped
to the Drosophila Anatomy Ontology term for the cell type it is composed primarily of. Clusters
that no anatomy term describes well enough are held back rather than given a vague
term, so every cluster VFB shows has a cell type. Expression is summarised per cluster
from the authors' count data. The studies include the
[Fly Cell Atlas](https://flycellatlas.org/) and the
[Aging Fly Cell Atlas](https://hongjielilab.org/afca/).

## Finding clusters and genes

Clusters for a cell type are reached through the `scRNAseq data for…`
query on that cell type's Term Info pane. Datasets themselves are found by searching for
`scRNAseq` and filtering to `Dataset`.

![transcriptomics_query](https://www.virtualflybrain.org/images/scRNAseq/cluster_query.png)

Genes in a cluster can be filtered by function and sorted by expression level and by
extent — the proportion of cells in the cluster expressing the gene. As with other VFB
result tables, the list exports as CSV.

_Only genes with extent > 0.2 in a cluster are included._

![cluster_genes](https://www.virtualflybrain.org/images/scRNAseq/gene_expression.png)

The same queries are available through
[VFB_connect](https://vfb-connect.readthedocs.io/en/stable/API_reference.html#transcriptomics-queries).

## Samples, assays and clusterings

Each dataset also has pages for what was sequenced and how it was analysed:

- **Samples**: the dissected tissue, with its stage, tissue, sex and the fly stock,
  FlyBase strain or genotype it came from.
- **Assays**: the sequencing libraries made from each Sample, linked to their GEO, SRA
  and BioSample records.
- **Clusterings**: the authors' analyses, each with its clusters and the Samples its
  cells came from. A dataset can have several, for example one per stage.

A dataset's Term Info offers `Clusterings in…`, `Samples in…` and `Assays in…`, and a
Clustering offers its clusters, Samples and Assays. Cluster tables show the stages and
tissues of the Samples behind each cluster, apart from any stage the cluster itself was
given from its expression. From a stock, strain, allele or split combination,
`scRNAseq samples from…` and `scRNAseq clusters from samples of…` find the data from
those flies. See the [Queries Reference](/docs/website-features/queries/#how-a-scrnaseq-dataset-is-organised).

## Datasets

Gene counts are after the extent filter above, so they are lower than the gene count
reported by the original study. Ordered by cluster count. Datasets that span several
stages are listed under each on [Datasets by stage](/docs/data/stages/).

{{< dataset-table set="scrnaseq" >}}

Clusters a study left untyped, or typed only as a generic cell or neuron, are not
loaded, so these counts can be lower than the study's own. The table is generated from
the VFB knowledge base each time the site is built, so it shows what VFB currently
holds; the machine-readable version, from the
[content report](/blog/2022/01/01/vfb-content-report/) run after each data release, is
[scRNAseq_DataSets.tsv](https://github.com/VirtualFlyBrain/VFB_reporting_results/blob/master/scRNAseq_DataSets.tsv).
