import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { IDW_DEMO_SAMPLES } from '../src/engine/idwDemoData.js';

const csv = readFileSync(new URL('../test-data/idw/ndu-campus-synthetic-idw.csv', import.meta.url), 'utf8').trim();
const [headerLine, ...lines] = csv.split(/\r?\n/);
const headers = headerLine.split(',');
const records = lines.map(line => Object.fromEntries(line.split(',').map((value, index) => [headers[index], value])));

test('in-memory IDW demo exactly matches the documented synthetic CSV fixture', () => {
  assert.equal(IDW_DEMO_SAMPLES.length, 9);
  assert.equal(records.length, 9);
  for (let i = 0; i < records.length; i += 1) {
    const row = records[i];
    const demo = IDW_DEMO_SAMPLES[i];
    assert.equal(demo.sampleCode, row.sample_code);
    assert.equal(demo.latitude, Number(row.latitude_dd));
    assert.equal(demo.longitude, Number(row.longitude_dd));
    assert.equal(demo.coordinateDatum, row.coordinate_datum);
    assert.equal(demo.coordinateStorageCRS, row.coordinate_storage_crs);
    for (const [field, csvField] of [['tds','tds_mg_l'], ['ec','ec_us_cm'], ['no3','no3_mg_l'], ['fe','fe_mg_l'], ['cl','cl_mg_l']]) {
      assert.equal(demo.parameters[field].canonical, Number(row[csvField]));
    }
    assert.match(demo.sampleCode, /^SYN-IDW-/);
  }
});

test('IDW demo records are isolated objects and contain no persistent database identifiers', () => {
  for (const sample of IDW_DEMO_SAMPLES) {
    assert.equal(sample.id, undefined);
    assert.equal(sample.createdAt, undefined);
    assert.equal(sample.syncStatus, undefined);
  }
});
