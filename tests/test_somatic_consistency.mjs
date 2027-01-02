#!/usr/bin/env node
/**
 * Consistency & traceability test for the Somatic Oncology Genomics Series
 * portfolio integration: verifies every synced metric JSON and SVG/HTML asset
 * matches the committed source files in `onco-somatic-suite/`.
 */

import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portfolioRoot = path.resolve(__dirname, '..');
const suiteRoot = path.resolve(portfolioRoot, '..', 'onco-somatic-suite');

function sha256(p) {
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}

const pairs = [
  ['src/data/somaticMetrics.generated.json', 'somatic-benchmark/results/tables/portfolio_metrics.json'],
  ['public/previews/somatic-oncology/pr_curve.svg', 'somatic-benchmark/results/figures/pr_curve.svg'],
  ['public/previews/somatic-oncology/filter_ablation.svg', 'somatic-benchmark/results/figures/filter_ablation.svg'],
  ['public/previews/somatic-oncology/vaf_stratified_recall.svg', 'somatic-benchmark/results/figures/vaf_stratified_recall.svg'],
  ['public/previews/somatic-oncology/lod_purity_curve.svg', 'somatic-benchmark/results/figures/lod_purity_curve.svg'],
  ['public/previews/somatic-oncology/caller_comparison.svg', 'somatic-benchmark/results/figures/caller_comparison.svg'],
  ['public/previews/somatic-oncology/case_report_example.html', 'somatic-report/reports/PAIR_HCC1395_EXAMPLE.report.html'],
  ['public/previews/somatic-oncology/qc_monitor_dashboard.html', 'ngs-run-qc-monitor/dist/index.html'],
];

for (const [portRel, suiteRel] of pairs) {
  const p1 = path.join(portfolioRoot, portRel);
  const p2 = path.join(suiteRoot, suiteRel);
  assert.ok(fs.existsSync(p1), `Missing portfolio asset: ${portRel}`);
  assert.ok(fs.existsSync(p2), `Missing suite source asset: ${suiteRel}`);
  assert.equal(sha256(p1), sha256(p2), `Hash mismatch between ${portRel} and ${suiteRel}`);
}

const metrics = JSON.parse(fs.readFileSync(path.join(portfolioRoot, 'src/data/somaticMetrics.generated.json'), 'utf8'));
assert.equal(metrics.research_use_only, true);
assert.equal(metrics.truth_set, 'SEQC2_HCC1395_v1.2.1');
assert.ok(metrics.limitations.length >= 3);

console.log(`SUCCESS: All ${pairs.length} Somatic Oncology portfolio assets trace byte-for-byte to onco-somatic-suite.`);
