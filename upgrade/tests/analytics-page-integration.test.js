import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/AnalyticsPage.jsx', import.meta.url), 'utf8');

test('analytics page exposes PCA and k-means using the saved sample register', () => {
  assert.match(page, /principalComponentAnalysis/);
  assert.match(page, /kMeansClustering/);
  assert.match(page, /Run PCA/);
  assert.match(page, /Run clustering/);
  assert.match(page, /listSamples\(\)/);
});

test('multivariate page states listwise deletion and never imputes missing values with zero', () => {
  assert.match(page, /listwise-complete/);
  assert.match(page, /never zero-filled/);
  assert.match(page, /Object\\.fromEntries\\(selected\\.map\\(key => \\[key,\\s*s\\.parameters\\?\\.\\[key\\]\\?\\.canonical\\]\\)\\)/);
  assert.doesNotMatch(page, /canonical\s*\|\|\s*0/);
});
