# Connected TB Genomics Portfolio — Integration Audit

> **Research Use Only:** All public repositories audited here are bioinformatics research and portfolio projects using exclusively public (ENA/SRA/CRyPTIC) or synthetic data. None is a validated clinical diagnostic tool.

**Audit date (UTC):** 2026-12-27  
**Branch:** `phase-1-contracts`  
**Audited repositories:** `portfolio`, `nf-variant-calling`, `tb-drug-resistance-pipeline`, `lims-simulation` (plus documented interface to private RC3ID TB tNGS R Markdown workflow).

---

## 1. Repository Inventory & High-Level Status

| Repository | Local Path | Audited `main` Commit | Tags | Live URL | License | CI Status (latest on `main`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `portfolio` | `mnawawii/portfolio` | `56fed1a` | none | https://mnawawii.github.io/portfolio | **Missing** (MIT approved for Phase 10) | Passing (`Deploy to GitHub Pages`, run `51967612596`, 42s) |
| `nf-variant-calling` | `mnawawii/nf-variant-calling` | `fb9fdd4` | none | — | MIT | Passing (`CI - Variant Calling Pipeline`, run `51800617154`, 1m11s) |
| `tb-drug-resistance-pipeline` | `mnawawii/tb-drug-resistance-pipeline` | `022b9d4` | none | — | MIT | Passing (`CI - TB Drug Resistance Pipeline`, run `51964692052`, 1m57s) |
| `lims-simulation` | `mnawawii/lims-simulation` | `7cb990e` | none | https://mnawawii.github.io/lims-simulation/ | **Missing** (MIT approved for Phase 10) | Passing (`Deploy to GitHub Pages`, run `51755851056`, 20s) |
| RC3ID TB tNGS Reporting | *(private — not in workspace)* | N/A | N/A | N/A | Private | N/A (only synthetic manifest-compatible template will be public in Phase 7) |

---

## 2. Structure, Entrypoints & Execution per Repository

### 2.1 `portfolio`
- **Stack:** Astro `^7.5.2`, Tailwind CSS `^4.3.5` (`@tailwindcss/vite`), Node `>=22.23.4` (CI runs Node `24`; local VM has Node `v22.23.5`).
- **Layout:**
  - `src/data/*.ts`: structured site copy (`profile.ts`, `experience.ts`, `projects.ts`, `publications.ts`, `skills.ts`, `index.ts`).
  - `src/components/*.astro`: page sections plus interactive `PipelinePreview.astro` (workflow SVG, MultiQC iframe, synthetic VCF table).
  - `src/pages/index.astro` and `src/pages/projects/tb-drug-resistance.astro`: homepage and standalone TB case study.
  - `public/previews/`: static copies of `nf-variant-calling/multiqc_report.html` (2.5 MB) and `tb-drug-resistance/{tb_resistance_report.html, *.svg}` (currently byte-for-byte identical to `tb-drug-resistance-pipeline/report/`).
- **How to run:** `npm install`, `npm run dev` (`astro dev --background`), `npm run build`, `npm run preview`.
- **CI:** `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on push to `main` using `withastro/action@v6`. No pull-request build check or Lighthouse/accessibility check exists.
- **README quality:** Minimal (28 lines). Lists stack, layout, and npm commands; lacks series overview, data-provenance traceability note, research-use disclaimer, license, and citation metadata.

### 2.2 `nf-variant-calling`
- **Stack:** Nextflow DSL2 (`manifest.version = '1.0.0'`, `nextflowVersion = '>=22.10.0'`), Docker BioContainers, Python 3 stdlib test data generator.
- **Layout:**
  - `main.nf`, `nextflow.config`
  - `modules/`: `fastqc.nf`, `fastp.nf`, `bwa_align.nf` (`BWA_INDEX`, `BWA_ALIGN`), `bcftools_call.nf` (`BCFTOOLS_CALL`), `multiqc.nf`
  - `scripts/generate_test_data.py` (`SEED = 42`, 50 kb `chr1`, 5 planted homozygous SNPs, 3,333 PE150 pairs)
  - `assets/test_data/`: committed `ref.fa`, `expected_snps.txt`, `samplesheet.csv`, `sample1_R{1,2}.fastq.gz`
- **How to run:**
  - Synthetic CI test: `nextflow run main.nf -profile test,docker`
  - Custom data: `nextflow run main.nf -profile docker --input samplesheet.csv --reference ref.fa --outdir results`
- **CI:** `.github/workflows/ci.yml` runs on push/PR to `main`/`master`: regenerates deterministic test dataset, runs `-profile test,docker`, asserts all 5 SNPs in `results/variants/sample1.filtered.vcf.gz` and `results/multiqc/multiqc_report.html`.
- **README quality:** Good (128 lines) with Mermaid workflow diagram, container table, quickstart, and output tree. **Missing:** research-use disclaimer, `CITATION.cff`, shared-module documentation, and data-contract reference.

### 2.3 `tb-drug-resistance-pipeline`
- **Stack:** Nextflow DSL2 (`manifest.version = '1.0.0'`, `nextflowVersion = '>=22.10.0'`), Docker BioContainers, Python 3 stdlib scripts (`select_cohort.py`, `evaluate_qc.py`, `validate_predictions.py`, `generate_report.py`), `unittest` suite (`tests/test_metrics.py`, 9 tests).
- **Layout:**
  - `main.nf`, `nextflow.config`, `samplesheet.csv` (30 CRyPTIC ENA isolates), `phenotypes.csv` (CRyPTIC pDST + MICs + quality), `data/provenance.json`
  - `modules/`: `download_ena.nf` (`DOWNLOAD_ENA`, `GENERATE_TEST_READS`), `fastqc.nf`, `fastp.nf`, `tbprofiler.nf` (`TBPROFILER_PROFILE`, `TBPROFILER_COLLATE`), `evaluate_qc.nf`, `multiqc.nf`
  - `report/`: `tb_resistance_report.html`, `figures/*.svg` (4 SVGs), `tables/{qc_summary.tsv,validation_metrics.tsv,discordant_cases.tsv,validation_summary.json}`
  - `tests/test_metrics.py`
- **How to run:**
  - Unit tests: `python3 -m unittest discover -s tests -v`
  - CI smoke test: `nextflow run main.nf -profile test,docker`
  - Full public cohort: `nextflow run main.nf -profile docker` (downloads ~7.52 GB FASTQs from ENA) followed by manual runs of `scripts/validate_predictions.py` and `scripts/generate_report.py`.
- **CI:** `.github/workflows/ci.yml` runs `unittest` (9 tests), then `nextflow run main.nf -profile test,docker`, then verifies QC PASS (1/1), `drtype == "RR-TB"`, `("rpoB", "p.Ser450Leu")` in `dr_variants`, and `multiqc_report.html`.
- **README quality:** Strong (146 lines) with prominent research-use disclaimer, biological question, Mermaid architecture, pinned table, QC threshold rationale, full validation table, discordant-case hypotheses, limitations, and citations. **Missing:** `CITATION.cff`, shared-module provenance, and data-contract links.

### 2.4 `lims-simulation`
- **Stack:** Single-file static HTML/CSS/JS (`index.html`, 77 lines, 14.8 KB), Google Fonts (`IBM Plex Sans`), client-side `localStorage` (`lims-sim-1`), GitHub Pages.
- **Layout:** `index.html`, `README.md`, `.nojekyll`, `.github/workflows/deploy.yml`.
- **How to run:** Open `index.html` in a browser or visit https://mnawawii.github.io/lims-simulation/.
- **CI:** GitHub Pages deployment only (`deploy.yml`); no automated linting, HTML validation, or JavaScript tests.
- **README quality:** Very short (19 lines). Explains features and includes a synthetic-data privacy note, but lacks a formal research-use disclaimer, license, architecture/contract notes, and testing instructions.

---

## 3. Tool, Container & Infrastructure Version Matrix

| Component | `nf-variant-calling` | `tb-drug-resistance-pipeline` | `portfolio` / `lims-simulation` | Pinning / Consistency Gap |
| :--- | :--- | :--- | :--- | :--- |
| Nextflow (`nextflow.config`) | `>=22.10.0` | `>=22.10.0` | — | Minimum constraint only |
| Nextflow (CI install) | `curl -fsSL https://get.nextflow.io \| bash` (observed `26.10.9` build `15737`) | `curl -fsSL https://get.nextflow.io \| bash` (observed `26.10.9` build `15737`) | — | **Unpinned in CI** — should pin `NXF_VER=26.10.9` (or chosen LTS) |
| Java (CI) | Temurin 21 (`actions/setup-java@v4`) | Temurin 21 (`actions/setup-java@v5`) | — | Action version drift (`v4` vs `v5`) |
| `actions/checkout` | `@v4` | `@v4` | `@v7` | Action version drift (`v4` vs `v7`) |
| Docker profile options | `docker.runOptions = '-u $(id -u):$(id -g)'` | `docker.fixOwnership = true` | — | **Inconsistent Docker ownership handling** |
| FastQC | `quay.io/biocontainers/fastqc:0.13.0--hdfd78af_0` | `quay.io/biocontainers/fastqc:0.13.0--hdfd78af_0` | — | Consistent tag; no `@sha256:` digest yet |
| fastp | `quay.io/biocontainers/fastp:1.4.0--h43da1c4_0` | `quay.io/biocontainers/fastp:1.4.0--h43da1c4_0` | — | Consistent tag; no `@sha256:` digest yet |
| MultiQC | `quay.io/biocontainers/multiqc:1.35--pyhdfd78af_2` | `quay.io/biocontainers/multiqc:1.35--pyhdfd78af_2` | — | Consistent tag; no `@sha256:` digest yet |
| BWA + Samtools | `mulled-v2-fe8faa...0` (BWA 0.7.19 + Samtools 1.22.1) | *(uses TB-Profiler bundled samtools/bwa)* | — | Only in `nf-variant-calling` |
| BCFtools | `quay.io/biocontainers/bcftools:1.25` | — | — | **Missing BioContainers build hash suffix** (`--...`) and digest |
| TB-Profiler | — | `quay.io/biocontainers/tb-profiler:7.0.1--pyhdfd78af_0` | — | Good tag; DB `who_v3` commit `618cf0ff` asserted at runtime |
| Reference genome | Synthetic `chr1` (50 kb) | Bundled H37Rv (`NC_000962.3` inside TB-Profiler DB) | — | Reference accession/checksum not explicitly emitted in output metadata |
| Resistance catalogue | — | `who_v3` (commit `618cf0ff`, 2026-03-11) | RC3ID tNGS: WHO v2 (2023) | Two WHO catalogue editions across WGS vs tNGS |
| Python | 3.x stdlib (`generate_test_data.py`) | 3.10+ stdlib (scripts & `unittest`) | — | Clean zero-dependency stdlib design |
| Node / Astro | — | — | `package.json`: Node `>=22.23.4`, Astro `^7.5.2`; CI: Node `24` | Minor Node version drift (`22.23.5` local vs `24` CI) |

---

## 4. Gaps and Inconsistencies Blocking End-to-End Integration

### 4.1 Byte-for-Byte Duplicated Nextflow Modules
- `diff -u` confirms `modules/fastqc.nf`, `modules/fastp.nf`, and `modules/multiqc.nf` are **100% identical** between `nf-variant-calling` and `tb-drug-resistance-pipeline`.
- Resource labels diverge slightly in `nextflow.config` (`process_low`: 2 CPUs in `nf-variant-calling` vs 1 CPU in `tb-drug-resistance-pipeline`; `process_medium`: 4 GB vs 3 GB).
- Neither pipeline provides `nextflow_schema.json`, `--help`, a `singularity` profile, or `nf-test` unit tests.

### 4.2 Incompatible Samplesheet & Identifier Formats
- `nf-variant-calling` requires `sample,fastq_1,fastq_2` (local file paths; column named `sample`, not `sample_id`).
- `tb-drug-resistance-pipeline` requires `sample_id,fastq_1_url,fastq_2_url,fastq_1_md5,fastq_2_md5` (ENA remote URLs only; cannot run directly on local paired FASTQ paths without modifying `main.nf`).
- `lims-simulation` generates IDs like `S-26-0001` (aliquots `S-26-0001-A1`), has no `batch_id`, `platform`, `assay`, or `fastq_1`/`fastq_2` fields, and cannot export a samplesheet CSV or import a results manifest.
- Neither pipeline validates `sample_id` against a pseudonymous-ID policy to guard against accidental PHI/patient-name leakage.

### 4.3 Missing Results Manifest & Un-Gated Pipeline Flow
- `tb-drug-resistance-pipeline` currently has **no unified JSON results manifest** per sample or per batch. Downstream scripts consume three separate ad-hoc directories/files (`results/tbprofiler/*.results.json`, `results/qc/qc_summary.json`, `phenotypes.csv`).
- **QC is not a true gate:** `EVALUATE_QC` runs *after* `TBPROFILER_PROFILE` and *in parallel with* `TBPROFILER_COLLATE`. Failing samples (like `ERR2184327`) are still profiled and collated; exclusion only occurs later inside `validate_predictions.py`.
- There is no `WARN` QC status and no explicit taxonomic contamination / NTM classifier (e.g., Kraken2) beyond `% mapped to H37Rv`.
- **Critical artifact retention issue:** `TBPROFILER_PROFILE` executes `rm -rf bam vcf tmp` before process exit. As a result, BAM and VCF files are discarded and unavailable for Phase 4 (independent VCF re-annotation against WHO catalogue), Phase 5 (sub-threshold heteroresistance pileup/calling), and Phase 6 (masked core-SNP alignment & phylogeny).
- **Committed cohort data limitation:** Only summary tables (`report/tables/*`), figures (`report/figures/*.svg`), and the HTML report are committed in `tb-drug-resistance-pipeline`. Per-sample `results/tbprofiler/*.results.json`, BAMs, and VCFs for the 30 CRyPTIC isolates are not stored in Git (appropriate for size, but important for planning Phases 3–6).

### 4.4 Drug, Variant & Interpretation Vocabulary Drift
- **Drug identifiers:** `phenotypes.csv`, `validate_predictions.py`, and `validation_metrics.tsv` use full lowercase names (`rifampicin`, `isoniazid`, `ethambutol`, `levofloxacin`, `moxifloxacin`, `amikacin`, `bedaquiline`, `linezolid`); `data/provenance.json` and `portfolio` use 3-letter codes (`RIF`, `INH`, `EMB`, `LEV`, `MXF`, `AMI`, `BDQ`, `LZD`). Note that WHO/TB-Profiler also use `AMK` (vs `AMI`) and `LFX` (vs `LEV`) in external tables, requiring canonical codes with explicit alias mappings.
- **Variant notation:** Pipeline outputs use HGVS 3-letter/coding notation (`rpoB p.Ser450Leu`, `inhA c.-777C>T`, `rrs n.1401A>G`), whereas `portfolio` prose mixes 1-letter shorthand (`embB Q497R`, `gyrA A90V/D94H`) and HGVS.
- **Ternary vs binary resistance calls:** `validate_predictions.py` collapses WHO Group 3 (`Uncertain significance`) variants to predicted `S` for 2×2 pDST validation, whereas Results Manifest v1 introduces `S|R|U` calls (`U` for uncertain/indeterminate). The mapping between `S|R|U` and binary pDST benchmarking must be explicitly versioned.

### 4.5 LIMS & Portfolio Disconnection
- `lims-simulation` is currently a monolithic 77-line minified Indonesian-only HTML file (`lang="id"`) with no modular JS structure, no automated tests, no sequencing metadata, and no contract import/export.
- `portfolio` hardcodes every metric table (`drugMetrics`, `discordantIsolates`, `variants`) inside `src/pages/projects/tb-drug-resistance.astro` and `src/data/projects.ts` instead of generating them from versioned manifests, and copies preview SVGs/HTML manually into `public/previews/`.
- `portfolio/src/data/projects.ts` separates `tb-drug-resistance-pipeline` and `nf-variant-calling` (featured) from `lims-simulation` and `tngs-batch-rmarkdown-pipeline` ("Other projects") rather than presenting them as one connected clinical-genomics workflow.
- Neither `portfolio` nor `lims-simulation` has a `LICENSE` file yet (MIT approved for Phase 10); none of the four repos has a `CITATION.cff`.
