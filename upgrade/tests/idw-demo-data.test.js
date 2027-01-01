import test from 'node:test';
import assert from 'node:assert/strict';
import { IDW_DEMO_SAMPLES } from '../src/engine/idwDemoData.js';

test('in-memory IDW demo contains the nine documented synthetic training locations and values', () => {
  assert.equal(IDW_DEMO_SAMPLES.length, 9);
  const expected = [
    ['SYN-IDW-01', 4.9710, 6.0706, 185, 370, 8.2, 0.18, 42],
    ['SYN-IDW-02', 4.9710, 6.0800, 210, 420, 9.1, 0.22, 48],
    ['SYN-IDW-03', 4.9710, 6.0894, 238, 476, 10.4, 0.25, 55],
    ['SYN-IDW-04', 4.9800, 6.0706, 172, 344, 7.6, 0.15, 39],
    ['SYN-IDW-05', 4.9800, 6.0800, 205, 410, 8.8, 0.20, 46],
    ['SYN-IDW-06', 4.9800, 6.0894, 252, 504, 11.2, 0.29, 59],
    ['SYN-IDW-07', 4.9890, 6.0706, 198, 396, 8.5, 0.19, 44],
    ['SYN-IDW-08', 4.9890, 6.0800, 226, 452, 9.8, 0.24, 52],
    ['SYN-IDW-09', 4.9890, 6.0894, 275, 550, 12.6, 0.34, 66]
  ];
  IDW_DEMO_SAMPLES.forEach((sample, index) => {
    const [code, latitude, longitude, tds, ec, no3, fe, cl] = expected[index];
    assert.equal(sample.sampleCode, code);
    assert.equal(sample.latitude, latitude);
    assert.equal(sample.longitude, longitude);
    assert.equal(sample.coordinateDatum, 'WGS84');
    assert.equal(sample.coordinateStorageCRS, 'EPSG:4326');
    assert.deepEqual(
      Object.fromEntries(['tds','ec','no3','fe','cl'].map(key => [key, sample.parameters[key].canonical])),
      { tds, ec, no3, fe, cl }
    );
  });
});

test('IDW demo records have no persistent database or sync identifiers', () => {
  for (const sample of IDW_DEMO_SAMPLES) {
    assert.equal(sample.id, undefined);
    assert.equal(sample.createdAt, undefined);
    assert.equal(sample.syncStatus, undefined);
  }
});
