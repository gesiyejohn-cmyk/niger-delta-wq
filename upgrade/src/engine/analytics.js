// Exploratory multivariate analytics for saved water-quality samples.
// PCA and k-means use listwise-complete rows: a row is omitted if any
// selected variable is missing or invalid. No missing value is zero-filled.

const isMeasured = value => value !== null && value !== undefined &&
  !(typeof value === 'string' && value.trim() === '') &&
  typeof value !== 'boolean' && Number.isFinite(Number(value));

function prepareMatrix(rows, variables) {
  if (!Array.isArray(rows) || !Array.isArray(variables) || variables.length < 2) {
    throw new Error('Select at least two variables and provide sample rows.');
  }
  if (new Set(variables).size !== variables.length || variables.some(v => typeof v !== 'string' || !v.trim())) {
    throw new Error('Variable names must be unique, non-empty strings.');
  }
  const complete = [];
  const excluded = [];
  rows.forEach((row, index) => {
    const values = variables.map(key => row?.[key]);
    if (values.every(isMeasured)) complete.push({ sourceIndex: index, values: values.map(Number) });
    else excluded.push(index);
  });
  if (complete.length < 3) throw new Error('At least three listwise-complete samples are required.');
  const means = variables.map((_, j) => complete.reduce((sum, row) => sum + row.values[j], 0) / complete.length);
  const scales = variables.map((_, j) => {
    const variance = complete.reduce((sum, row) => sum + (row.values[j] - means[j]) ** 2, 0) / (complete.length - 1);
    return Math.sqrt(variance);
  });
  const constant = variables.filter((_, j) => !Number.isFinite(scales[j]) || scales[j] <= Number.EPSILON * Math.max(1, Math.abs(means[j])));
  if (constant.length) throw new Error('Remove constant or near-constant variables: ' + constant.join(', ') + '.');
  const matrix = complete.map(row => row.values.map((value, j) => (value - means[j]) / scales[j]));
  if (matrix.some(row => row.some(value => !Number.isFinite(value)))) throw new Error('Standardized data exceed the supported numeric range.');
  return { matrix, complete, excluded, means, scales };
}

function covarianceMatrix(matrix) {
  const p = matrix[0].length, n = matrix.length;
  return Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) =>
    matrix.reduce((sum, row) => sum + row[i] * row[j], 0) / (n - 1)));
}

// Jacobi rotations for a real symmetric matrix; returns orthonormal eigenvectors.
function symmetricEigen(matrix) {
  const n = matrix.length;
  const a = matrix.map(row => [...row]);
  const vectors = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 1 : 0));
  const maxIterations = 100 * n * n;
  for (let iteration = 0; iteration < maxIterations; iteration++) {
    let p = 0, q = 1, largest = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (Math.abs(a[i][j]) > largest) { largest = Math.abs(a[i][j]); p = i; q = j; }
    }
    if (largest < 1e-12) break;
    const angle = 0.5 * Math.atan2(2 * a[p][q], a[q][q] - a[p][p]);
    const c = Math.cos(angle), s = Math.sin(angle);
    const app = a[p][p], aqq = a[q][q], apq = a[p][q];
    a[p][p] = c*c*app - 2*s*c*apq + s*s*aqq;
    a[q][q] = s*s*app + 2*s*c*apq + c*c*aqq;
    a[p][q] = a[q][p] = 0;
    for (let k = 0; k < n; k++) if (k !== p && k !== q) {
      const akp = a[k][p], akq = a[k][q];
      a[k][p] = a[p][k] = c*akp - s*akq;
      a[k][q] = a[q][k] = s*akp + c*akq;
    }
    for (let k = 0; k < n; k++) {
      const vkp = vectors[k][p], vkq = vectors[k][q];
      vectors[k][p] = c*vkp - s*vkq;
      vectors[k][q] = s*vkp + c*vkq;
    }
  }
  return Array.from({ length: n }, (_, i) => ({
    value: a[i][i], vector: vectors.map(row => row[i])
  })).sort((x, y) => y.value - x.value);
}

export function principalComponentAnalysis(rows, variables, componentCount = 2) {
  const prepared = prepareMatrix(rows, variables);
  const p = variables.length;
  if (!Number.isInteger(componentCount) || componentCount < 1 || componentCount > Math.min(p, 2)) {
    throw new Error('Choose one or two principal components.');
  }
  const eigen = symmetricEigen(covarianceMatrix(prepared.matrix));
  const total = eigen.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  if (!Number.isFinite(total) || total <= 0) throw new Error('PCA could not identify positive variance.');
  const selected = eigen.slice(0, componentCount);
  const components = selected.map((item, index) => ({
    name: 'PC' + (index + 1),
    eigenvalue: Math.max(0, item.value),
    explainedVariance: Math.max(0, item.value) / total,
    loadings: variables.map((variable, j) => ({ variable, loading: item.vector[j] }))
  }));
  const scores = prepared.matrix.map((row, i) => ({
    sourceIndex: prepared.complete[i].sourceIndex,
    score: components.map(component => component.loadings.reduce((sum, loading, j) => sum + row[j] * loading.loading, 0))
  }));
  return {
    method: 'PCA on standardized correlation matrix',
    missingPolicy: 'listwise deletion; no zero imputation',
    variables: [...variables], sampleCount: scores.length,
    excludedRowIndices: prepared.excluded,
    components, scores,
    cumulativeExplainedVariance: components.reduce((sum, item) => sum + item.explainedVariance, 0)
  };
}

export function kMeansClustering(rows, variables, clusterCount = 2, maxIterations = 100) {
  const prepared = prepareMatrix(rows, variables);
  const data = prepared.matrix, n = data.length;
  if (!Number.isInteger(clusterCount) || clusterCount < 2 || clusterCount >= n) {
    throw new Error('Cluster count must be at least 2 and less than the complete sample count.');
  }
  if (!Number.isInteger(maxIterations) || maxIterations < 1 || maxIterations > 1000) {
    throw new Error('Maximum iterations must be an integer from 1 to 1000.');
  }
  const distanceSquared = (a, b) => a.reduce((sum, value, j) => sum + (value - b[j]) ** 2, 0);
  const centroids = [data[0].slice()];
  while (centroids.length < clusterCount) {
    let chosen = -1, farthest = -1;
    data.forEach((point, i) => {
      const nearest = Math.min(...centroids.map(center => distanceSquared(point, center)));
      if (nearest > farthest) { farthest = nearest; chosen = i; }
    });
    if (farthest <= 1e-12) throw new Error('The requested cluster count exceeds the number of distinct sample profiles.');
    centroids.push(data[chosen].slice());
  }
  let assignments = new Array(n).fill(-1), iterations = 0;
  for (; iterations < maxIterations; iterations++) {
    const next = data.map(point => {
      let best = 0, distance = distanceSquared(point, centroids[0]);
      for (let k = 1; k < centroids.length; k++) {
        const candidate = distanceSquared(point, centroids[k]);
        if (candidate < distance) { distance = candidate; best = k; }
      }
      return best;
    });
    const counts = centroids.map((_, k) => next.filter(value => value === k).length);
    if (counts.some(count => count === 0)) throw new Error('A cluster became empty; use fewer clusters or review the sample profiles.');
    const updated = centroids.map((_, k) => data[0].map((__, j) =>
      data.reduce((sum, point, i) => sum + (next[i] === k ? point[j] : 0), 0) / counts[k]));
    const stable = next.every((value, i) => value === assignments[i]);
    const movement = updated.reduce((sum, center, k) => sum + distanceSquared(center, centroids[k]), 0);
    centroids.splice(0, centroids.length, ...updated);
    assignments = next;
    if (stable || movement < 1e-12) { iterations++; break; }
  }
  const clusters = centroids.map((centroid, k) => ({
    cluster: k + 1,
    size: assignments.filter(value => value === k).length,
    centroid: variables.map((variable, j) => ({ variable, standardizedValue: centroid[j] }))
  }));
  return {
    method: 'Deterministic k-means on standardized variables',
    missingPolicy: 'listwise deletion; no zero imputation',
    variables: [...variables], sampleCount: n,
    excludedRowIndices: prepared.excluded, iterations,
    assignments: assignments.map((cluster, i) => ({ sourceIndex: prepared.complete[i].sourceIndex, cluster: cluster + 1 })),
    clusters
  };
}
