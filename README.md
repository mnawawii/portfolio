# Muhamad Nawawi — Connected TB Genomics Portfolio

> **Research Use Only:** This portfolio, case study, and static dashboard present public (ENA/CRyPTIC) and synthetic research outputs only. None of the tools or reports are validated for clinical diagnosis or patient care.

Static Astro + Tailwind CSS portfolio for **Muhamad Nawawi** (Biomolecular Analyst, RC3ID, Universitas Padjadjaran), presenting four contract-linked *Mycobacterium tuberculosis* genomics repositories as one closed-loop workflow.

- **Live site:** https://mnawawii.github.io/portfolio/
- **CRyPTIC case study:** `/projects/tb-drug-resistance/`
- **Static manifest dashboard:** `/projects/tb-dashboard/`
- **Series overview:** [`docs/SERIES_OVERVIEW.md`](docs/SERIES_OVERVIEW.md)

## Quick Start

```bash
npm ci && npm run build && npm test
```

*(For local interactive development, run `npx astro dev --background` and manage with `npx astro dev status` / `stop`.)*

## Architecture

```mermaid
flowchart LR
    M["data/manifests/batch_*.manifest.v1.json<br/>(4 schema-valid v1 manifests · 42 isolates)"]
    GEN["scripts/build_dashboard_data.mjs<br/>(prebuild validator & aggregator)"]
    JSON["src/data/tbDashboard.generated.json"]
    ASTRO["Astro 7.5 + Tailwind 4 Static Build"]
    DIST["dist/ (Homepage, Case Study, /projects/tb-dashboard/)"]
    TEST["tests/test_dashboard_consistency.mjs<br/>(Raw Manifests == JSON == Built HTML)"]

    M --> GEN --> JSON --> ASTRO --> DIST --> TEST
    M --> TEST
```

## Shared Data Contracts

All metrics on `/projects/tb-dashboard/` are built deterministically from committed **Batch Results Manifest v1** JSON files conforming to [`tb-drug-resistance-pipeline/docs/contracts/`](https://github.com/mnawawii/tb-drug-resistance-pipeline/tree/main/docs/contracts) (`v1.0.0`; see [`docs/contracts.md`](docs/contracts.md)).

## Testing & Verification

```bash
# 1. Build static site (runs build_dashboard_data.mjs via prebuild)
npm run build

# 2. Verify raw manifests == generated JSON == built HTML numbers
npm test

# 3. Preview locally
npm run preview
```

## Limitations

- The static dashboard has no backend; updating cohort numbers requires committing a new validated `batch_*.manifest.v1.json` and rebuilding.
- The 30-isolate `CRYPTIC-30-BASELINE` manifest is compiled deterministically from saved Phase 1/4 baseline tables (`scripts/compile_cryptic_baseline_manifest.py`), with unexecuted full-cohort Kraken2/phylogeny fields explicitly set to `null` (`TODO: run locally`).

## Citation & License

- **Citation:** See [`CITATION.cff`](CITATION.cff).
- **License:** Released under the [MIT License](LICENSE).
