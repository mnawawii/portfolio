# Connected *Mycobacterium tuberculosis* Genomics Portfolio — Series Overview

> **Research Use Only:** Every repository, pipeline, report, simulation, and dashboard in this series uses public (ENA/CRyPTIC) or synthetic data only. None of these components is a validated clinical diagnostic tool or production LIMS.

This series connects four repositories into one reproducible, contract-driven *Mycobacterium tuberculosis* (MTB) genomics workflow:

```mermaid
flowchart LR
    LIMS["1. lims-simulation (v1.0.0)<br/>9x9 Cryobox LIMS · Role Masking"]
    MOD["2. nf-variant-calling (v2.1.0 / lib v2.0.0)<br/>Shared DSL2 Modules (SHA-256 locked)"]
    TB["3. tb-drug-resistance-pipeline (v1.8.0)<br/>QC Gate · WHO v3 · Het · IQ-TREE · Reports"]
    DASH["4. portfolio (v1.0.0)<br/>Case Study & Static TB Dashboard"]

    LIMS -->|"Samplesheet v1 CSV"| TB
    MOD -. "Pinned DSL2 modules" .-> TB
    TB -->|"Batch Results Manifest v1 JSON"| DASH
    TB -->|"Batch Results Manifest v1 JSON / CSV"| LIMS
```

## Repositories & Pinned Versions

| Stage | Repository | Local Release Tag | Role | Live / Key Entry Point | License |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **01 & Loopback** | [`mnawawii/lims-simulation`](https://github.com/mnawawii/lims-simulation) | `v1.0.0` | Static browser LIMS on synthetic data: 9×9 cryobox slots, sequencing linkage, Samplesheet v1 export, Manifest v1 JSON/CSV import, audit trail, and deterministic `Peneliti` masking (`RES-####`). | [Live LIMS Demo](https://mnawawii.github.io/lims-simulation/) | MIT |
| **02** | [`mnawawii/nf-variant-calling`](https://github.com/mnawawii/nf-variant-calling) | `v2.1.0` *(module pin `v2.0.0`)* | Modular Nextflow DSL2 paired-end variant calling pipeline and reusable digest-pinned module library (`VALIDATE_SAMPLESHEET`, `FASTQC`, `FASTP`, `BWA_ALIGN`, `BCFTOOLS_CALL`, `MULTIQC`), verified by `nf-test` (`7/7`). | [Repository](https://github.com/mnawawii/nf-variant-calling) | MIT |
| **03–05** | [`mnawawii/tb-drug-resistance-pipeline`](https://github.com/mnawawii/tb-drug-resistance-pipeline) | `v1.8.0` | MTB WGS workflow: H37Rv + Kraken2 `2.17.2` QC gate, TB-Profiler `7.0.1` (`who_v3` `618cf0ff`), independent VCF re-annotation, pDST validation, exploratory FreeBayes `1.3.10` heteroresistance flags, masked core-SNP + IQ-TREE `3.1.4` phylogeny/clusters, and manifest-only WCAG AA HTML + synthetic tNGS R Markdown reports. | [Repository](https://github.com/mnawawii/tb-drug-resistance-pipeline) | MIT |
| **04 & 06** | [`mnawawii/portfolio`](https://github.com/mnawawii/portfolio) | `v1.0.0` | Astro + Tailwind static portfolio hosting the 30-isolate CRyPTIC pDST validation case study (`/projects/tb-drug-resistance/`) and the build-time static TB genomics dashboard (`/projects/tb-dashboard/`, 4 batches / 42 isolates, Lighthouse 100/100). | [Live Portfolio](https://mnawawii.github.io/portfolio/) | MIT |

## Shared Versioned Data Contracts (`v1.0.0`)

Canonical schemas, examples, and zero-dependency validator live in [`tb-drug-resistance-pipeline/docs/contracts/`](https://github.com/mnawawii/tb-drug-resistance-pipeline/tree/main/docs/contracts):

1. **Samplesheet v1 (`samplesheet.v1.schema.json`)** — Exported by `lims-simulation`, validated and consumed by both `nf-variant-calling` and `tb-drug-resistance-pipeline` (pseudonymous `sample_id`, platform/FASTQ pairing checks).
2. **Per-Sample & Batch Results Manifest v1 (`results_manifest.{sample,batch}.v1.schema.json`)** — Emitted and schema-checked inside `tb-drug-resistance-pipeline`, consumed exclusively by manifest-only HTML/tNGS report generators, the `portfolio` build-time dashboard, and `lims-simulation` import.
3. **Drug & Variant Vocabulary v1 (`drug_variant_vocabulary.v1.json`)** — Single 19-drug canonical WHO code table (`RIF`, `INH`, `EMB`, `PZA`, `LEV`, `MXF`, `BDQ`, `LZD`, `CFZ`, `CYC`, `DLM`, `PMD`, `AMI`, `STM`, `ETH`, `KAN`, `CAP`, `RFB`, `PAS`), 6 WHO confidence grades, and HGVS conventions shared across every repo.

## Verified End-to-End Evidence

- **CRyPTIC pDST baseline (`n = 30`, 8 sites):** `29/30` QC pass (`ERR2184327` excluded at `87.29%` ≥10× breadth), `155/174` (`89.1%`) concordance across 6 drugs, `19` discordant pairs across `6` isolates explained (`tb-drug-resistance-pipeline/report/tables/`).
- **Synthetic CI variant calling (`nf-variant-calling`):** `6,666/6,666` PE150 reads aligned, `5/5` planted SNPs recovered, `7/7` `nf-test` checks passing.
- **Heteroresistance spike-in & phylogeny demos (`tb-drug-resistance-pipeline`):** 15-condition live Docker FreeBayes spike-in benchmark (`5%`/`10%`/`20%` AF, strand-bias rejection, `ERR4813953` `embB p.Gln497Arg` replicated at `9.18%` AF); 6-isolate synthetic masked core-SNP + IQ-TREE `3.1.4` demo (`SYNTHETIC-PHYLO-01`, exact `3/9/12/30` SNP distances, 5/12-SNP clusters).
- **Live LIMS → Pipeline → LIMS round-trip (`lims-simulation`):** Exported `samplesheet_LIMS-RT-01.v1.csv` (`S-26-0003` + `S-26-0004`), ran `tb-drug-resistance-pipeline v1.7.0` in Docker (`25/25` tasks), re-imported `batch_LIMS-RT-01.manifest.v1.json` (`2/2` matched, `S-26-0003` `RR-TB` `rpoB p.Ser450Leu`, `S-26-0004` `Susceptible`), verified `Peneliti` `RES-####` masking across UI & audit logs (`8/8` Node tests).
- **Static manifest dashboard (`portfolio`):** Build-time aggregation across 4 schema-valid manifests (`42` isolates), verified by automated manifest-to-HTML consistency tests (`2/2`) and headless Chrome Lighthouse (`100/100/100/100` mobile & desktop).

## Honest Scope & Local Re-Run Note

- Full-cohort re-execution of the 30 public CRyPTIC ENA FASTQ pairs (~7.52 GB) for Kraken2 contamination and whole-cohort phylogeny was not re-downloaded in the CI/devbox environment (`TODO: run locally`); the baseline manifest explicitly records `null` for those fields rather than fabricating metrics.
- Real RC3ID Deeplex Myc-TB / MiSeq i100 Plus patient spreadsheets remain strictly private; only the synthetic manifest-compatible tNGS adapter (`SYNTHETIC-TNGS-01`) is public.
