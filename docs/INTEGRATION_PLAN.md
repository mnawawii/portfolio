# Connected TB Genomics Portfolio — Integration Plan

> **Research Use Only:** All work described here builds a public research and portfolio workflow on open-access (ENA/SRA/CRyPTIC) and synthetic data. Nothing in these repositories is a validated clinical diagnostic tool.

**Plan version:** 1.0 (Phase 1 deliverable, 2026-12-27)  
**Canonical data contracts:** `tb-drug-resistance-pipeline/docs/contracts/` (`v1.0.0`)  
**Cross-repo audit:** [`INTEGRATION_AUDIT.md`](INTEGRATION_AUDIT.md)

---

## 1. End-to-End Architecture & Data Flow

```mermaid
flowchart LR
    LIMS["lims-simulation<br/>(Export Samplesheet v1 CSV)"] -->|"samplesheet.v1.csv"| SHARED["nf-variant-calling<br/>(Shared DSL2 Modules:<br/>validate, fastqc, fastp, align, call, multiqc)"]
    SHARED -->|"Pinned shared modules"| TB["tb-drug-resistance-pipeline<br/>(QC Gate + TB-Profiler + VCF Re-annot<br/>+ Heteroresistance + Phylogeny)"]
    TB -->|"results_manifest.{sample,batch}.v1.json"| REP["Report Generator<br/>(WGS + Synthetic tNGS HTML/PDF)"]
    TB -->|"results_manifest.batch.v1.json"| DASH["portfolio<br/>(/projects/tb-dashboard/ &<br/>connected case study)"]
    TB -->|"results_manifest.batch.v1.json"| LIMS
```

---

## 2. Phase-by-Phase Repository Change Matrix

| Phase | `nf-variant-calling` | `tb-drug-resistance-pipeline` | `lims-simulation` | `portfolio` |
| :--- | :--- | :--- | :--- | :--- |
| **1 — Audit, Baselines, Contracts** *(current)* | Baseline (`docs/baselines/`), contract pointer (`docs/contracts.md`) | Baseline (`docs/baselines/`), v1 schemas, vocabulary, examples, validator, unit tests | Baseline (`docs/baselines/`), contract pointer (`docs/contracts.md`) | `INTEGRATION_AUDIT.md`, `INTEGRATION_PLAN.md`, baseline index, contract pointer |
| **2 — Shared Modules & Hardened Core** | Refactor into reusable modules/subworkflows (`validate_samplesheet`, `fastqc`, `fastp`, `bwa_align`, `bcftools_call`, `multiqc`), `nextflow_schema.json`, `--help`, `singularity` profile, pinned `bcftools` build tag, `nf-test` suite, pin Nextflow in CI, tag release | Adopt pinned shared modules from `nf-variant-calling` (remove duplicated `fastqc.nf`, `fastp.nf`, `multiqc.nf`), accept Samplesheet v1 (local + ENA URLs), standardize params/profiles/`nextflow_schema.json`/`--help`, add `nf-test`, pin Nextflow in CI | No changes | No changes |
| **3 — Formal QC Gate & Results Manifest** | No changes (unless shared QC helper needed) | Add configurable `QC_GATE` subworkflow (PASS/WARN/FAIL + machine-readable reasons + species/contamination check), block FAIL samples from interpretation while keeping them in batch summary, emit & schema-validate per-sample + batch manifests v1, reproduce `ERR2184327` FAIL (`87.29%`) / 29 PASS | No changes | No changes |
| **4 — Resistance Interpretation & Validation** | No changes | Retain indexed VCF/BAM outputs, split interpretation (`S/R/U` + WHO grade) from calling, add independent VCF re-annotation against pinned WHO v3 catalogue & comparison table, turn `validate_predictions.py` + plotting into one-command reproducible pipeline/script step, explain all 19 discordant calls | No changes | No changes |
| **5 — Low-Frequency Variants & Heteroresistance** | Optional shared low-frequency pileup helper if reusable | Add sub-threshold heteroresistance detector (configurable min AF & depth) writing `heteroresistance_flags` without mutating `S/R` calls; test on `ERR4813953` (`embB p.Gln497Arg` ~9.2% AF) and deterministic synthetic spike-ins (5%, 10%, 20% AF) | No changes | No changes |
| **6 — Lineage, Phylogeny & Clusters** | No changes | Add `PHYLOGENY_CLUSTER` subworkflow: mask PE/PPE & repetitive MTB regions (documented BED), masked core-SNP alignment, pairwise SNP-distance matrix, ML tree (IQ-TREE vs FastTree justified), configurable cluster thresholds (default 5 & 12 SNPs), write `cluster` block into manifests, generate annotated tree & heatmap scripts | No changes | No changes |
| **7 — Report Generator (WGS + Synthetic tNGS)** | No changes | Build manifest-only sample & batch HTML (print-to-PDF) report generator with provenance, QC, resistance, heteroresistance, lineage, cluster, disclaimer; add synthetic tNGS R Markdown/HTML template consuming identical manifest v1 + vocabulary; add golden-file & PII-scan tests | No changes | No changes |
| **8 — LIMS Integration** | No changes | Provide synthetic cohort manifest fixture for LIMS round-trip test | Modularize static HTML/JS (zero-build), add sequencing linkage fields, export Samplesheet v1 CSV, import & schema-validate Batch Results Manifest v1 (JSON/CSV), enforce Researcher masking + audit trail, add `docs/lims-target-mapping.md` and automated/manual test script | No changes |
| **9 — Static Dashboard** | No changes | Export/commit validated batch manifest(s) consumed at build time | No changes | Add build-time manifest ingestion script, `/projects/tb-dashboard/` responsive accessible page, manifest-to-UI consistency check in CI, real Lighthouse report |
| **10 — Portfolio Integration & Consistency** | Refresh README, add `CITATION.cff`, research disclaimer, final CI check | Refresh README, add `CITATION.cff`, final CI check | Refresh README, add MIT `LICENSE`, `CITATION.cff`, research disclaimer | Update `projects.ts` & case study with clickable series pipeline diagram, trace every number to repo files, add MIT `LICENSE`, `CITATION.cff`, root series overview doc, consistency audit & `npm run build` |

---

## 3. Phase 2 Shared-Module Strategy

### Modules to Share from `nf-variant-calling`

| Module / Subworkflow | Currently Duplicated? | Shared Responsibility |
| :--- | :---: | :--- |
| `modules/local/fastqc/main.nf` | Yes (byte-for-byte identical) | Raw paired/single-end read QC |
| `modules/local/fastp/main.nf` | Yes (byte-for-byte identical) | Adapter trimming & Q20/len>=50 filtering |
| `modules/local/multiqc/main.nf` | Yes (byte-for-byte identical) | Aggregated HTML QC report |
| `modules/local/bwa_align/main.nf` | Used by `nf-variant-calling`; reusable for Phase 5/6 H37Rv alignment if needed | Reference indexing, BWA-MEM alignment, Samtools sort/index/stats |
| `modules/local/bcftools_call/main.nf` | Used by `nf-variant-calling`; reusable for Phase 4/5/6 calling | `bcftools mpileup` + `call` + filter + stats |
| `subworkflows/local/validate_samplesheet/main.nf` | New (shared) | Parse & validate Samplesheet v1 CSV against `samplesheet.v1.schema.json` |

### Recommended Reuse Mechanism: Git-Tagged Release + Lockfile-Verified Vendoring

- **Chosen approach:** Tag `nf-variant-calling` (e.g., `v2.0.0` at Phase 2 end) and vendor the shared modules into `tb-drug-resistance-pipeline/modules/nf-variant-calling/` alongside a small `modules/nf-variant-calling/MODULES_LOCK.json` (recording upstream repo, git tag, commit SHA, and per-file SHA-256) and a `scripts/sync_shared_modules.py --check` CI verification step.
- **Why this over Nextflow remote includes (`include { ... } from 'https://...'`):**
  1. Works offline and in air-gapped/restricted clinical-lab compute environments without runtime GitHub fetches.
  2. Guarantees byte-for-byte reproducibility via SHA-256 verification in CI without relying on experimental Nextflow remote-module syntax that varies across Nextflow versions.
  3. Eliminates hand-maintained duplication: CI fails if any vendored module diverges from the pinned `nf-variant-calling` tag without updating the lockfile.

---

## 4. Reality Checks & Prompt Risks Flagged Early

Per Phase 1 item 4, the following items in Sections 1–5 of the master prompt conflict with current repo reality or environment constraints and should be accounted for before entering later phases:

1. **BAM and VCF files are currently deleted inside `TBPROFILER_PROFILE` (`rm -rf bam vcf tmp`)**:
   - *Impact:* Phases 4 (independent VCF re-annotation), 5 (low-frequency pileup/calling), and 6 (masked core-SNP alignment & phylogeny) all require BAM/VCF files.
   - *Plan:* Update `TBPROFILER_PROFILE` (or use shared `BWA_ALIGN` + `BCFTOOLS_CALL`) in Phase 3/4 to emit indexed BAM/VCF into optional publish channels while keeping work-dir cleanup controllable.
2. **Per-sample CRyPTIC raw outputs (7.52 GB FASTQs, per-sample `*.results.json`, BAMs, VCFs) are not committed to Git**:
   - *Impact:* Reproducing new pipeline stages (Kraken2 contamination in Phase 3, VCF re-annotation in Phase 4, low-frequency calling on `ERR4813953` in Phase 5, and core-SNP phylogeny in Phase 6) on all 30 CRyPTIC isolates cannot run inside standard GitHub Actions CI or a lightweight cloud VM without re-downloading 7.52 GB and pulling multi-GB databases.
   - *Plan:* Build complete, unit- and CI-tested synthetic datasets (including synthetic spike-in reads at 5%/10%/20% AF and synthetic multi-isolate MTB core-SNP fixtures) so CI runs end-to-end in <3 minutes. For the full 30-isolate CRyPTIC cohort, either run locally on your workstation (marking unexecuted metrics `TODO: run locally` until run) or run a targeted subset when feasible.
3. **Kraken2 database size (Phase 3)**:
   - *Impact:* Standard Kraken2 databases are 8–70+ GB — impractical for Docker images or GitHub Actions CI.
   - *Plan:* Support configurable `--kraken2_db` with a documented fetch/checksum script for production/local runs, plus a tiny synthetic/minimal H37Rv + NTM + decoy test database (a few MB) for CI so contamination detection is genuinely exercised in CI.
4. **Independent VCF re-annotation against WHO v3 (Phase 4)**:
   - *Impact:* TB-Profiler bundles `who_v3` (commit `618cf0ff`) internally; an external re-annotator using different transcript/HGVS rules (e.g., `fabG1` vs `inhA` promoter numbering) can create false disagreements unrelated to resistance biology.
   - *Plan:* Extract the pinned WHO v3 catalogue rules with verifiable checksum from the pinned container (or WHO 2026 official CSV with SHA-256) and normalize coordinate/HGVS representation via `drug_variant_vocabulary.v1.json`, reporting both exact matches and annotation-convention differences honestly.
5. **Ternary `S|R|U` calls vs baseline `155/174` concordance (Phase 4)**:
   - *Impact:* The baseline `155/174 (89.08%)` treats WHO Group 3 (`Uncertain significance`) variants as predicted `S` in the 2×2 confusion matrix. If `U` were excluded from the 2×2 table, `n_evaluated` would drop below 174 and alter baseline metrics.
   - *Plan:* Emit `S|R|U` faithfully in Results Manifest v1, and in `validate_predictions.py` report (a) primary binary benchmarking with WHO's standard `U → S` rule (reproducing `155/174` identically) alongside (b) an explicit breakdown of `U` call counts and sensitivity analysis excluding `U`.
6. **`lims-simulation` language & single-file structure (Phase 8)**:
   - *Impact:* `index.html` is currently a 77-line minified Indonesian-only (`lang="id"`) file. Adding Samplesheet v1 export, Results Manifest v1 JSON/CSV import, schema validation, and tests cleanly requires splitting into readable static JS/CSS modules (still zero-build for GitHub Pages).
   - *Open question for Phase 8:* Keep the LIMS UI in Indonesian (`id`) with English contract field labels, or add an `ID / EN` toggle for international hiring managers?
7. **Container digests & `bcftools:1.25` pin (Phase 2)**:
   - *Impact:* `quay.io/biocontainers/bcftools:1.25` lacks a BioContainers build hash suffix, and both CI workflows install Nextflow unpinned (`get.nextflow.io`).
   - *Plan:* Pin `NXF_VER=26.10.9` in both CI workflows and resolve immutable BioContainers tags (and `@sha256:` digests where supported by Docker/Singularity) in Phase 2.
8. **Lighthouse audit environment (Phase 9)**:
   - *Impact:* Generating real Lighthouse metrics requires headless Chromium + `lighthouse` CLI.
   - *Plan:* Verify availability in the VM or GitHub Actions before Phase 9; if unavailable, mark `TODO: run locally` rather than estimating scores.
