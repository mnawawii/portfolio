#!/usr/bin/env python3
"""
Deterministically compile batch_CRYPTIC-30-BASELINE.manifest.v1.json and
manifest_metadata.json from saved tb-drug-resistance-pipeline Phase 1/4/5
baseline outputs (zero invented numbers).

Sources:
  - report/tables/qc_summary.tsv
  - phenotypes.csv
  - report/tables/discordant_cases.tsv
  - report/tables/validation_summary.json
  - docs/baselines/heteroresistance_discordance_summary.json

Research use only — not a validated clinical diagnostic tool.
"""

from __future__ import annotations

import csv
import json
import re
from pathlib import Path
from typing import Any

PORTFOLIO_ROOT = Path(__file__).resolve().parent.parent
TB_REPO = PORTFOLIO_ROOT.parent / "tb-drug-resistance-pipeline"
MANIFESTS_DIR = PORTFOLIO_ROOT / "data" / "manifests"

DRUG_SPECS = [
    ("RIF", "rifampicin"),
    ("INH", "isoniazid"),
    ("EMB", "ethambutol"),
    ("LEV", "levofloxacin"),
    ("MXF", "moxifloxacin"),
    ("AMI", "amikacin"),
]
DRUG_NAME_TO_CODE = {name: code for code, name in DRUG_SPECS}

VAR_RE = re.compile(
    r"^(?P<gene>\S+)\s+(?P<hgvs>\S+)\s+\(depth=(?P<depth>\d+),\s*AF=(?P<af>[0-9.]+),\s*(?P<grade>[^)]+)\)$"
)
HET_RE = re.compile(
    r"^(?P<gene>\S+)\s+(?P<hgvs>\S+)\s+\(AF=(?P<af>[0-9.]+),\s*depth=(?P<depth>\d+),\s*(?P<grade>[^)]+)\)$"
)


def parse_variants(raw: str) -> list[dict[str, Any]]:
    if not raw or raw.strip().lower() == "none":
        return []
    out: list[dict[str, Any]] = []
    for chunk in raw.split(";"):
        m = VAR_RE.match(chunk.strip())
        if not m:
            continue
        out.append(
            {
                "gene": m.group("gene"),
                "hgvs": m.group("hgvs"),
                "allele_frequency": float(m.group("af")),
                "depth": int(m.group("depth")),
                "who_confidence_grade": m.group("grade").strip(),
            }
        )
    return out


def main() -> None:
    qc_path = TB_REPO / "report" / "tables" / "qc_summary.tsv"
    pheno_path = TB_REPO / "phenotypes.csv"
    disc_path = TB_REPO / "report" / "tables" / "discordant_cases.tsv"
    val_path = TB_REPO / "report" / "tables" / "validation_summary.json"
    het_path = TB_REPO / "docs" / "baselines" / "heteroresistance_discordance_summary.json"

    with pheno_path.open(encoding="utf-8", newline="") as fh:
        pheno_by_id = {row["sample_id"]: row for row in csv.DictReader(fh)}

    disc_by_key: dict[tuple[str, str], dict[str, str]] = {}
    with disc_path.open(encoding="utf-8", newline="") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            disc_by_key[(row["sample_id"], row["drug"])] = row

    het_raw = json.loads(het_path.read_text(encoding="utf-8"))
    het_by_sample: dict[str, list[dict[str, Any]]] = {}
    for pair in het_raw.get("pairs", []):
        vstr = pair.get("flagged_heteroresistance_variants", "none")
        if vstr == "none":
            continue
        sid = pair["sample_id"]
        dcode = DRUG_NAME_TO_CODE[pair["drug"]]
        cat = pair.get("exploratory_category", "")
        source = "qc_fail_variants" if cat == "sub_threshold_heteroresistance_fn" else "low_freq_caller"
        for chunk in vstr.split(";"):
            m = HET_RE.match(chunk.strip())
            if not m:
                continue
            het_by_sample.setdefault(sid, []).append(
                {
                    "drug_code": dcode,
                    "gene": m.group("gene"),
                    "hgvs": m.group("hgvs"),
                    "allele_frequency": float(m.group("af")),
                    "depth": int(m.group("depth")),
                    "who_confidence_grade": m.group("grade").strip(),
                    "source": source,
                    "note": f"Exploratory Phase 5 baseline signal ({cat}); does not alter primary S/R/U calls.",
                }
            )

    val_summary = json.loads(val_path.read_text(encoding="utf-8"))
    expected_metrics = val_summary["primary_analysis_qc_pass"]["metrics_by_drug"]

    batch_id = "CRYPTIC-30-BASELINE"
    generated_at = "2026-04-06T00:00:00Z"
    disclaimer = (
        "Research use only — compiled deterministically from saved public CRyPTIC 30-isolate "
        "baseline tables (tb-drug-resistance-pipeline v1.0.0); not a validated clinical diagnostic tool."
    )
    tool_versions = {
        "fastqc": "0.12.1",
        "fastp": "0.23.4",
        "samtools": "1.21",
        "tb-profiler": "7.0.1",
        "multiqc": "1.25.1",
    }
    reference = {
        "name": "Mycobacterium tuberculosis H37Rv",
        "accession": "NC_000962.3",
        "length_bp": 4411532,
        "sha256": None,
    }
    catalogue = {
        "name": "WHO MTB Mutation Catalogue",
        "version": "who_v3",
        "commit": "618cf0ff",
        "release_date": "2026-03-11",
    }

    samples: list[dict[str, Any]] = []
    lineage_counts: dict[str, int] = {}
    res_counts = {code: {"S": 0, "R": 0, "U": 0} for code, _ in DRUG_SPECS}
    qc_counts = {"PASS": 0, "WARN": 0, "FAIL": 0}
    het_flagged_samples = 0
    site_by_sample: dict[str, str] = {}

    with qc_path.open(encoding="utf-8", newline="") as fh:
        qc_rows = list(csv.DictReader(fh, delimiter="\t"))

    for row in qc_rows:
        sid = row["sample_id"]
        qc_status = row["qc_status"]
        qc_counts[qc_status] += 1
        pheno = pheno_by_id[sid]
        site_by_sample[sid] = pheno["site"]

        qc_reasons: list[str] = []
        if qc_status != "PASS":
            if "LOW_GENOME_COV_10X" in row["qc_flags"]:
                qc_reasons.append("LOW_BREADTH_10X")
            else:
                qc_reasons.append("QC_THRESHOLD_FAILED")

        sub_lin = row["sub_lineage"] or None
        main_lin = row["main_lineage"] or None
        mixed = bool(sub_lin and ";" in sub_lin)
        supporting = [x.strip() for x in (sub_lin or "").split(";") if x.strip()]
        if main_lin:
            lineage_counts[main_lin] = lineage_counts.get(main_lin, 0) + 1

        resistance: list[dict[str, Any]] = []
        if qc_status != "FAIL":
            for code, name in DRUG_SPECS:
                disc = disc_by_key.get((sid, name))
                if disc:
                    call = disc["genotypic_prediction"]
                    svars = parse_variants(disc["dr_variants_summary"])
                    note = f"Discordant with pDST ({disc['discordance_type']}; MIC {disc['mic_mg_l']} mg/L)."
                else:
                    call = pheno[name]
                    svars = []
                    note = (
                        "Concordant with HIGH-quality CRyPTIC pDST in saved baseline; "
                        "per-variant HGVS details for concordant calls require local pipeline re-run."
                    )
                res_counts[code][call] += 1
                resistance.append(
                    {
                        "drug_code": code,
                        "drug_name": name,
                        "call": call,
                        "supporting_variants": svars,
                        "interpretation_note": note,
                    }
                )

        het_flags = het_by_sample.get(sid, []) if qc_status != "FAIL" else []
        if het_flags:
            het_flagged_samples += 1

        dr_type = "Not_Evaluated" if qc_status == "FAIL" else row["drtype"]

        samples.append(
            {
                "schema_version": "1.0.0",
                "disclaimer": disclaimer,
                "sample_id": sid,
                "batch_id": batch_id,
                "platform": "illumina",
                "assay": "wgs",
                "generated_at_utc": generated_at,
                "pipeline_name": "tb-drug-resistance-pipeline",
                "pipeline_version": "1.0.0",
                "tool_versions": tool_versions,
                "reference": reference,
                "catalogue": catalogue,
                "qc": {
                    "status": qc_status,
                    "reasons": qc_reasons,
                    "metrics": {
                        "mean_depth": float(row["genome_mean_depth"]),
                        "median_depth": float(row["genome_median_depth"]),
                        "breadth_10x_pct": float(row["genome_cov_10x_pct"]),
                        "pct_mapped": float(row["pct_reads_mapped"]),
                        "contamination_estimate_pct": None,
                        "contamination_method": None,
                        "q30_rate_pct": float(row["q30_rate_after"]),
                        "gc_content_pct": float(row["gc_content_after"]),
                    },
                },
                "lineage": {
                    "main_lineage": main_lin,
                    "sub_lineage": sub_lin,
                    "mixed_infection": mixed,
                    "supporting_lineages": supporting,
                },
                "dr_type": dr_type,
                "resistance": resistance,
                "heteroresistance_flags": het_flags,
                "cluster": None,
                "artifacts": {
                    "multiqc_report": None,
                    "vcf": None,
                    "vcf_index": None,
                    "bam": None,
                    "bam_index": None,
                    "tbprofiler_json": None,
                    "report": "previews/tb-drug-resistance/tb_resistance_report.html",
                },
            }
        )

    # Verify exact numerical agreement with saved validation_summary.json
    for code, name in DRUG_SPECS:
        exp = expected_metrics[name]
        exp_r = exp["tp"] + exp["fp"]
        exp_s = exp["tn"] + exp["fn"]
        assert res_counts[code]["R"] == exp_r, f"{code} R mismatch: {res_counts[code]['R']} != {exp_r}"
        assert res_counts[code]["S"] == exp_s, f"{code} S mismatch: {res_counts[code]['S']} != {exp_s}"

    batch_manifest = {
        "schema_version": "1.0.0",
        "disclaimer": disclaimer,
        "batch_id": batch_id,
        "generated_at_utc": generated_at,
        "pipeline_name": "tb-drug-resistance-pipeline",
        "pipeline_version": "1.0.0",
        "tool_versions": tool_versions,
        "reference": reference,
        "catalogue": catalogue,
        "summary": {
            "total_samples": len(samples),
            "qc_pass": qc_counts["PASS"],
            "qc_warn": qc_counts["WARN"],
            "qc_fail": qc_counts["FAIL"],
            "flagged_heteroresistance_samples": het_flagged_samples,
            "cluster_count": None,
            "lineage_counts": dict(sorted(lineage_counts.items())),
            "resistance_counts_by_drug": res_counts,
        },
        "samples": samples,
        "artifacts": {
            "multiqc_report": None,
            "batch_report": "previews/tb-drug-resistance/tb_resistance_report.html",
            "collated_summary": None,
            "validation_summary": "report/tables/validation_summary.json",
            "phylogeny_tree": None,
            "snp_distance_matrix": None,
        },
    }

    MANIFESTS_DIR.mkdir(parents=True, exist_ok=True)
    out_manifest = MANIFESTS_DIR / "batch_CRYPTIC-30-BASELINE.manifest.v1.json"
    out_manifest.write_text(json.dumps(batch_manifest, indent=2) + "\n", encoding="utf-8")

    metadata = {
        "batches": {
            "CRYPTIC-30-BASELINE": {
                "label": "CRyPTIC Public WGS Cohort (n=30)",
                "cohort_type": "Public CRyPTIC WGS",
                "default_site": "Multi-site (CRyPTIC)",
                "notes": (
                    "Compiled deterministically from saved Phase 1/4 baseline logs "
                    "(29/30 QC PASS, 155/174 pDST concordant). Full-cohort Kraken2 "
                    "contamination and phylogeny require local 7.52 GB ENA re-run (TODO: run locally)."
                ),
            },
            "SYNTHETIC-PHYLO-01": {
                "label": "Synthetic WGS Phylogeny & Cluster Cohort (n=6)",
                "cohort_type": "Synthetic WGS Demo",
                "default_site": "synthetic-phylo",
                "notes": (
                    "Live Docker run of tb-drug-resistance-pipeline v1.6.0 (-profile phylo_test,docker) "
                    "demonstrating masked core-SNP distances, IQ-TREE phylogeny, and 5/12-SNP clustering."
                ),
            },
            "SYNTHETIC-TNGS-01": {
                "label": "Synthetic tNGS Amplicon Cohort (n=4)",
                "cohort_type": "Synthetic tNGS Demo",
                "default_site": "synthetic-tngs",
                "notes": (
                    "Synthetic Deeplex-like targeted NGS manifest exercising PASS/WARN/FAIL QC gating, "
                    "WHO Group 3 'U' call handling, and 4.8% minority heteroresistance flagging."
                ),
            },
            "LIMS-RT-01": {
                "label": "LIMS → Pipeline → LIMS Round-Trip Cohort (n=2)",
                "cohort_type": "Synthetic LIMS Round-Trip",
                "default_site": "synthetic-lims",
                "notes": (
                    "Live Docker run of tb-drug-resistance-pipeline v1.7.0 executed directly on "
                    "samplesheet_LIMS-RT-01.v1.csv exported from lims-simulation."
                ),
            },
        },
        "sample_sites": site_by_sample,
    }
    (MANIFESTS_DIR / "manifest_metadata.json").write_text(
        json.dumps(metadata, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote {out_manifest} ({len(samples)} samples; QC PASS={qc_counts['PASS']}, FAIL={qc_counts['FAIL']}, HET={het_flagged_samples})")


if __name__ == "__main__":
    main()
