import test from 'node:test';
import assert from 'node:assert/strict';
import { IDW_DEMO_SAMPLES } from '../src/engine/idwDemoData.js';
import { decimalToUTM, getStandardUTMZone } from '../src/engine/coordinates.js';
import { generateIDWGrid, idwInterpolate } from '../src/engine/idw.js';

test('synthetic IDW example completes the documented WGS84-to-UTM 20 by 20 workflow', () => {
  const zones = new Set(IDW_DEMO_SAMPLES.map(sample =>
    getStandardUTMZone(sample.latitude, sample.longitude) + (sample.latitude < 0 ? 'S' : 'N')
  ));
  assert.deepEqual([...zones], ['32N']);

  const projected = IDW_DEMO_SAMPLES.map(sample => {
    const utm = decimalToUTM(sample.latitude, sample.longitude, 32);
    assert.equal(utm.epsg, 32632);
    return {
      x: utm.easting,
      y: utm.northing,
      value: sample.parameters.tds.canonical
    };
  });

  const grid = generateIDWGrid(projected, {
    valueKey: 'value',
    power: 2,
    neighbours: 8,
    maxDistance: 5000,
    rows: 20,
    columns: 20
  });

  assert.equal(grid.rows, 20);
  assert.equal(grid.columns, 20);
  assert.equal(grid.cells.length, 400);
  assert.ok(grid.cells.some(cell => Number.isFinite(cell.value)),
    'the synthetic sample hull should contain interpolated TDS estimates');
  assert.ok(grid.cells.some(cell => cell.value === null && cell.status === 'Outside sample convex hull'),
    'grid cells outside the projected sample convex hull should remain masked');
  const exact = idwInterpolate(projected, projected[0], {
    valueKey: 'value', power: 2, neighbours: 8, maxDistance: 5000
  });
  assert.equal(exact.status, 'Exact sample location');
  assert.equal(exact.value, IDW_DEMO_SAMPLES[0].parameters.tds.canonical);
  assert.ok(grid.cells.some(cell => cell.status === 'Exact sample location'));
  assert.ok(grid.cells.some(cell => cell.status === 'Interpolated'));
  assert.match(grid.method, /convex-hull masked/);
  assert.match(grid.method, /not a groundwater-potential prediction/);
});
