import test from 'node:test';
import assert from 'node:assert/strict';
import { principalComponentAnalysis, kMeansClustering } from '../src/engine/analytics.js';

const rows = [
  { ph: 6.5, tds: 100, ec: 150 },
  { ph: 6.7, tds: 110, ec: 165 },
  { ph: 7.0, tds: 200, ec: 300 },
  { ph: 7.2, tds: 220, ec: 330 },
  { ph: 7.4, tds: null, ec: 360 }
];

test('PCA standardizes variables and returns ordered components and sample scores', () => {
  const result = principalComponentAnalysis(rows, ['ph', 'tds', 'ec'], 2);
  assert.equal(result.sampleCount, 4);
  assert.equal(result.excludedRowIndices[0], 4);
  assert.equal(result.components.length, 2);
  assert.ok(result.components[0].eigenvalue >= result.components[1].eigenvalue);
  assert.ok(result.components[0].explainedVariance > 0);
  assert.equal(result.scores.length, 4);
  assert.equal(result.missingPolicy, 'listwise deletion; no zero imputation');
});

test('PCA handles strongly correlated variables with dominant first component', () => {
  const result = principalComponentAnalysis([
    { a: 1, b: 2 }, { a: 2, b: 4 }, { a: 3, b: 6 }, { a: 4, b: 8 }
  ], ['a', 'b']);
  assert.ok(result.components[0].explainedVariance > 0.99);
});

test('PCA rejects too few complete rows, constant fields and invalid component counts', () => {
  assert.throws(() => principalComponentAnalysis([{ a: 1, b: 2 }, { a: 2, b: 3 }], ['a', 'b']), /three listwise-complete/);
  assert.throws(() => principalComponentAnalysis([{ a: 1, b: 2 }, { a: 1, b: 3 }, { a: 1, b: 4 }], ['a', 'b']), /constant or near-constant/);
  assert.throws(() => principalComponentAnalysis(rows, ['ph', 'tds'], 3), /one or two/);
});

test('PCA excludes null, blank, non-numeric, boolean and infinite values as incomplete', () => {
  const result = principalComponentAnalysis([
    { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 },
    { a: null, b: 5 }, { a: ' ', b: 6 }, { a: true, b: 7 }, { a: Infinity, b: 8 }
  ], ['a', 'b']);
  assert.deepEqual(result.excludedRowIndices, [3, 4, 5, 6]);
});

test('k-means separates two distinct standardized sample groups deterministically', () => {
  const data = [
    { a: 1, b: 10 }, { a: 1.1, b: 10.2 }, { a: 0.9, b: 9.8 },
    { a: 10, b: 100 }, { a: 10.1, b: 100.2 }, { a: 9.9, b: 99.8 }
  ];
  const result = kMeansClustering(data, ['a', 'b'], 2);
  assert.equal(result.sampleCount, 6);
  assert.equal(result.clusters.length, 2);
  assert.deepEqual(result.assignments, kMeansClustering(data, ['a', 'b'], 2).assignments);
  assert.deepEqual(result.clusters.map(cluster => cluster.size).sort(), [3, 3]);
});

test('k-means excludes incomplete rows and never converts them to zero', () => {
  const result = kMeansClustering(rows, ['ph', 'tds', 'ec'], 2);
  assert.deepEqual(result.excludedRowIndices, [4]);
  assert.equal(result.assignments.length, 4);
});

test('k-means rejects invalid cluster counts, insufficient rows and duplicate profiles', () => {
  assert.throws(() => kMeansClustering(rows, ['ph', 'tds'], 4), /less than the complete sample count/);
  assert.throws(() => kMeansClustering([{ a: 1, b: 2 }, { a: 2, b: 3 }], ['a', 'b']), /three listwise-complete/);
  assert.throws(() => kMeansClustering([{ a: 1, b: 2 }, { a: 1, b: 2 }, { a: 1, b: 2 }], ['a', 'b'], 2), /constant or near-constant/);
});

test('multivariate routines reject duplicate variables and malformed arguments', () => {
  assert.throws(() => principalComponentAnalysis(rows, ['ph', 'ph']), /unique/);
  assert.throws(() => kMeansClustering(rows, ['ph', 'tds'], 2, 0), /Maximum iterations/);
});
