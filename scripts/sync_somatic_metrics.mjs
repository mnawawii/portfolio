#!/usr/bin/env node
/**
 * Sync verified Somatic Oncology Genomics Series metrics & static previews from
 * sibling `onco-somatic-suite/` into `portfolio/` so every displayed figure and
 * number traces 1-to-1 to a committed repo file (never hand-typed).
 * Research Use Only.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portfolioRoot = path.resolve(__dirname, '..');
const suiteRoot = path.resolve(portfolioRoot, '..', 'onco-somatic-suite');

const srcMetrics = path.join(suiteRoot, 'somatic-benchmark', 'results', 'tables', 'portfolio_metrics.json');
const dstMetrics = path.join(portfolioRoot, 'src', 'data', 'somaticMetrics.generated.json');
const dstPreviews = path.join(portfolioRoot, 'public', 'previews', 'somatic-oncology');

fs.mkdirSync(dstPreviews, { recursive: true });
fs.copyFileSync(srcMetrics, dstMetrics);

const svgFiles = [
  'pr_curve.svg',
  'filter_ablation.svg',
  'vaf_stratified_recall.svg',
  'lod_purity_curve.svg',
  'caller_comparison.svg',
];
for (const f of svgFiles) {
  fs.copyFileSync(
    path.join(suiteRoot, 'somatic-benchmark', 'results', 'figures', f),
    path.join(dstPreviews, f),
  );
}

fs.copyFileSync(
  path.join(suiteRoot, 'somatic-report', 'reports', 'PAIR_HCC1395_EXAMPLE.report.html'),
  path.join(dstPreviews, 'case_report_example.html'),
);
fs.copyFileSync(
  path.join(suiteRoot, 'ngs-run-qc-monitor', 'dist', 'index.html'),
  path.join(dstPreviews, 'qc_monitor_dashboard.html'),
);

console.log('Synced somaticMetrics.generated.json + 5 SVGs + 2 HTML previews into portfolio.');
