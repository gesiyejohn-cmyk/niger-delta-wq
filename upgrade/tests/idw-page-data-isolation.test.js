import 'fake-indexeddb/auto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getDB } from '../src/storage/db.js';
import { listSamples } from '../src/storage/samples.js';
import { IDW_DEMO_SAMPLES } from '../src/engine/idwDemoData.js';

const page = readFileSync(new URL('../src/pages/IDWPage.jsx', import.meta.url), 'utf8');

test('IDW page keeps synthetic training data in local component state and exposes no sample mutation API', () => {
  assert.match(page, /import\\s*\\{\\s*listSamples\\s*\\}\\s*from\\s*['"]..\\/storage\\/samples\\.js['"]/);
  assert.match(page, /import\\s*\\{\\s*IDW_DEMO_SAMPLES\\s*\\}\\s*from\\s*['"]..\\/engine\\/idwDemoData\\.js['"]/);
  assert.match(page, /const sourceSamples = useDemo \\? IDW_DEMO_SAMPLES : samples;/);
  assert.match(page, /setUseDemo\\(true\\);\\s*setResult\\(null\\);\\s*setError\\(''\\);/);
  assert.doesNotMatch(page, /\\b(saveSample|deleteSample|restoreDatabase|createDatabaseBackup)\\b|db\\.transaction|\\.objectStore\\([^)]*\\)\\.put\\(/);
});

test('reading the synthetic IDW example leaves saved samples and sync queue unchanged', async () => {
  const db = await getDB();
  const sampleId = 'idw-isolation-regression-sample';
  const sample = {
    id: sampleId,
    sampleCode: 'IDW-ISOLATION-KEEP',
    stationName: 'Saved sample must remain unchanged',
    latitude: 4.98,
    longitude: 6.08,
    coordinateDatum: 'WGS84',
    coordinateStorageCRS: 'EPSG:4326',
    parameters: { tds: { canonical: 123, unit: 'mg/L' } }
  };
  await db.put('samples', sample);
  const beforeSamples = await db.getAll('samples');
  const beforeQueue = await db.getAll('syncQueue');

  const savedSamples = await listSamples();
  const selectedDemoSource = IDW_DEMO_SAMPLES;
  assert.equal(selectedDemoSource.length, 9);
  assert.equal(savedSamples.some(record => record.id === sampleId), true);
  assert.equal(selectedDemoSource.some(record => record.id === sampleId), false);

  assert.deepEqual(await db.getAll('samples'), beforeSamples);
  assert.deepEqual(await db.getAll('syncQueue'), beforeQueue);
  assert.deepEqual(await db.get('samples', sampleId), sample);
});
