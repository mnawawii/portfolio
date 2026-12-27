# Data Contracts Reference

> **Research Use Only:** All metrics, figures, and dashboards presented on this portfolio come from public or synthetic research runs and are not validated for clinical diagnosis.

All versioned data contracts for the connected TB genomics portfolio are maintained in one canonical location:

- **Canonical source:** [`tb-drug-resistance-pipeline/docs/contracts/`](https://github.com/mnawawii/tb-drug-resistance-pipeline/tree/phase-1-contracts/docs/contracts) (Contract version `1.0.0`)

## Contracts Consumed by `portfolio` (Phases 9–10)

1. **Batch Results Manifest v1 (`results_manifest.batch.v1.schema.json`)** — Build-time input for the `/projects/tb-dashboard/` static page and automated metric consistency checks.
2. **Drug & Variant Vocabulary v1 (`drug_variant_vocabulary.v1.json`)** — Ensures consistent 3-letter drug codes and canonical HGVS notation across case-study tables, dashboard filters, and project summaries.
