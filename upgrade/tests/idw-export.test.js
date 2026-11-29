import test from 'node:test';
import assert from 'node:assert/strict';
import { buildIDWGridCSV, getIDWGridExportFilename } from '../src/engine/idwExport.js';

function parseCSVLine(line) {
  const fields = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const character = line[i];
    if (quoted) {
      if (character === '"' && line[i + 1] === '"') {
        field += '"';
        i++;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ',') {
      fields.push(field);
      field = '';
    } else {
      field += character;
    }
  }
  fields.push(field);
  return fields;
}

const baseResult = {
  parameter: 'tds',
  epsg: 32632,
  method: 'Exploratory IDW; convex-hull masked; not a groundwater-potential prediction',
  sampleCount: 9,
  power: 2,
  neighbours: 8,
  maxDistance: 5000,
  rows: 20,
  columns: 20,
  cells: [
    { row: 0, col: 0, x: 650000, y: 550000, value: 205, status: 'Interpolated', used: 8 },
    { row: 0, col: 1, x: 650100, y: 550000, value: null, status: 'Outside sample convex hull', used: 0 }
  ]
};

test('synthetic IDW CSV identifies its training-only provenance in metadata and filename', () => {
  const rows = buildIDWGridCSV({ ...baseResult, synthetic: true })
    .split('\\r\\n')
    .map(parseCSVLine);
  assert.equal(rows.length, 4);
  assert.equal(rows[0].length, 19);
  assert.equal(rows[1].length, 19);
  assert.equal(rows[1][0], 'metadata');
  assert.equal(rows[1][1], 'synthetic_training_example');
  assert.equal(rows[1][2], 'SYNTHETIC TRAINING DATA - NOT FIELD OBSERVATIONS');
  assert.equal(rows[1][3], '9');
  assert.equal(rows[1][7], '2');
  assert.equal(rows[1][8], '8');
  assert.equal(rows[1][9], '5000');
  assert.equal(rows[2][0], 'cell');
  assert.equal(rows[2][1], 'synthetic_training_example');
  assert.equal(rows[2][16], '205');
  assert.equal(rows[3][16], '', 'masked cells must remain blank rather than becoming zero');
  assert.ok(rows.every(row => row.length === 19), 'CSV must remain a rectangular table');
  assert.equal(
    getIDWGridExportFilename({ ...baseResult, synthetic: true }),
    'ndwq-synthetic-training-idw-tds-EPSG32632.csv'
  );
});

test('saved-sample IDW CSV does not claim that field provenance has been verified', () => {
  const rows = buildIDWGridCSV({ ...baseResult, synthetic: false })
    .split('\\r\\n')
    .map(parseCSVLine);
  assert.equal(rows[1][1], 'saved_sample_registry');
  assert.equal(rows[1][2], 'Saved sample registry; field provenance not independently verified');
  assert.equal(
    getIDWGridExportFilename({ ...baseResult, synthetic: false }),
    'ndwq-saved-sample-registry-idw-tds-EPSG32632.csv'
  );
});

test('IDW CSV escapes spreadsheet formulas in string metadata', () => {
  const rows = buildIDWGridCSV({ ...baseResult, synthetic: true, parameter: '=HYPERLINK("x")' })
    .split('\\r\\n')
    .map(parseCSVLine);
  assert.equal(rows[1][4], '\'=HYPERLINK("x")');
  assert.equal(getIDWGridExportFilename({ ...baseResult, parameter: '../tds', synthetic: true }),
    'ndwq-synthetic-training-idw-__tds-EPSG32632.csv');
});

test('IDW CSV rejects missing calculated grids', () => {
  assert.throws(() => buildIDWGridCSV(null), /calculated IDW grid is required/);
});
