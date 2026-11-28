import { validateERTMeasurements } from '../engine/ertAcquisition.js';
import { validateGeologicalInterpretation } from '../engine/geologicalInterpretation.js';
import { getDB } from './db.js';

const makeId = () => globalThis.crypto?.randomUUID?.() || `geo_${Date.now()}_${Math.random().toString(36).slice(2)}`;

function stableSerialize(value) {
  if (Array.isArray(value)) return '[' + value.map(stableSerialize).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map(key =>
      JSON.stringify(key) + ':' + stableSerialize(value[key])
    ).join(',') + '}';
  }
  return JSON.stringify(value);
}

export async function saveVES(record) {
  const db = await getDB();
  const { interpretation, ...rawRecord } = record;
  const saved = { ...rawRecord, id: record.id || makeId(), createdAt: record.createdAt || new Date().toISOString() };
  const tx = db.transaction(['ves', 'vesInterpretations'], 'readwrite');
  await tx.objectStore('ves').put(saved);
  if (interpretation) await tx.objectStore('vesInterpretations').put({ ...interpretation, id: saved.id, vesId: saved.id });
  await tx.done;
  return saved;
}

export async function migrateLegacyVESInterpretations(db) {
  const tx = db.transaction(['ves', 'vesInterpretations'], 'readwrite');
  const transactionDone = tx.done;
  transactionDone.catch(() => {});
  const rawStore = tx.objectStore('ves');
  const interpretationStore = tx.objectStore('vesInterpretations');
  const rawRecords = await rawStore.getAll();
  try {
    for (const record of rawRecords) {
      const legacy = record.interpretation;
      if (!legacy || typeof legacy !== 'object' || Array.isArray(legacy)) continue;
      const existing = await interpretationStore.get(record.id);
      if (existing && stableSerialize(existing) !== stableSerialize({ ...legacy, id: record.id, vesId: record.id })) {
        throw new Error(`VES record ${record.id} already has a different separately stored interpretation.`);
      }
      if (!existing) await interpretationStore.put({ ...legacy, id: record.id, vesId: record.id });
      const normalized = { ...record };
      delete normalized.interpretation;
      await rawStore.put(normalized);
    }
    const savedInterpretations = await interpretationStore.getAll();
    await transactionDone;
    return { rawRecords, savedInterpretations };
  } catch (error) {
    try { tx.abort(); } catch { /* transaction may already be closed */ }
    await transactionDone.catch(() => {});
    throw new Error('VES interpretation migration was not completed: ' + error.message);
  }
}

export async function listVES() {
  const db = await getDB();
  const { rawRecords, savedInterpretations } = await migrateLegacyVESInterpretations(db);
  const byVesId = new Map(savedInterpretations.map(item => [item.vesId || item.id, item]));
  return rawRecords.map(record => ({ ...record, interpretation: byVesId.get(record.id) || null }));
}

export async function deleteVES(id) {
  const db = await getDB();
  const tx = db.transaction(['ves', 'vesInterpretations'], 'readwrite');
  await tx.objectStore('ves').delete(id);
  await tx.objectStore('vesInterpretations').delete(id);
  await tx.done;
}

export async function saveVESInterpretation(vesId, interpretation) {
  const db = await getDB();
  const tx = db.transaction(['ves', 'vesInterpretations'], 'readwrite');
  const raw = await tx.objectStore('ves').get(vesId);
  if (!raw) {
    await tx.done;
    throw new Error('The selected raw VES sounding no longer exists.');
  }
  await tx.objectStore('vesInterpretations').put({
    ...interpretation,
    id: vesId,
    vesId
  });
  await tx.done;
  return interpretation;
}

export async function saveERT(record) {
  const db = await getDB();
  const id = record.id || makeId();
  const { sourceImport, ...model } = record;
  const saved = { ...model, id, createdAt: record.createdAt || new Date().toISOString() };
  const tx = db.transaction(['ert', 'ertSource'], 'readwrite');
  if (sourceImport?.content != null) {
    await tx.objectStore('ertSource').put({
      id,
      fileName: sourceImport.fileName || 'imported-ert-model.csv',
      content: sourceImport.content,
      contentType: 'text/csv',
      importedAt: sourceImport.importedAt || new Date().toISOString()
    });
    saved.sourceImportId = id;
  }
  await tx.objectStore('ert').put(saved);
  await tx.done;
  return saved;
}
async function migrateLegacyERTSourceImports(db) {
  const tx = db.transaction(['ert', 'ertSource'], 'readwrite');
  const transactionDone = tx.done;
  transactionDone.catch(() => {});
  const models = await tx.objectStore('ert').getAll();
  const modelStore = tx.objectStore('ert');
  const sourceStore = tx.objectStore('ertSource');

  try {
    for (const model of models) {
      const legacySource = model.sourceImport;
      if (!legacySource || typeof legacySource !== 'object' || legacySource.content == null) continue;

      const existingSource = await sourceStore.get(model.id);
      if (existingSource && existingSource.content !== legacySource.content) {
        throw new Error(`ERT record ${model.id} already has a different separately stored source file.`);
      }

      if (!existingSource) {
        const sourceMetadata = { ...legacySource };
        delete sourceMetadata.id;
        await sourceStore.put({
          ...sourceMetadata,
          id: model.id,
          fileName: sourceMetadata.fileName || 'imported-ert-model.csv',
          contentType: sourceMetadata.contentType || 'text/csv',
          ...(!sourceMetadata.importedAt && model.createdAt ? { importedAt: model.createdAt } : {})
        });
      }

      const normalizedModel = { ...model };
      delete normalizedModel.sourceImport;
      normalizedModel.sourceImportId = model.id;
      await modelStore.put(normalizedModel);
    }
    await transactionDone;
  } catch (error) {
    try { tx.abort(); } catch { /* transaction may already be closed */ }
    await transactionDone.catch(() => {});
    throw new Error('ERT source migration was not completed: ' + error.message);
  }
}

export async function listERT() {
  const db = await getDB();
  await migrateLegacyERTSourceImports(db);
  return db.getAll('ert');
}

export async function getERTSource(id) {
  const db = await getDB();
  await migrateLegacyERTSourceImports(db);
  return db.get('ertSource', id);
}
export async function deleteERT(id) {
  const db = await getDB();
  const tx = db.transaction(['ert', 'ertSource', 'ertInterpretations'], 'readwrite');
  await tx.objectStore('ert').delete(id);
  await tx.objectStore('ertSource').delete(id);
  await tx.objectStore('ertInterpretations').delete(id);
  await tx.done;
}

export async function saveERTInterpretation(ertModelId, interpretation) {
  if (typeof ertModelId !== 'string' || !ertModelId.trim()) {
    throw new Error('An associated ERT model ID is required.');
  }
  if (!interpretation || typeof interpretation !== 'object' || Array.isArray(interpretation)) {
    throw new Error('A geological interpretation record is required.');
  }
  const db = await getDB();
  const tx = db.transaction(['ert', 'ertInterpretations'], 'readwrite');
  const model = await tx.objectStore('ert').get(ertModelId);
  if (!model) {
    await tx.done;
    throw new Error('The selected raw ERT model no longer exists.');
  }
  const validated = validateGeologicalInterpretation(interpretation, model);
  const saved = {
    ...validated,
    id: ertModelId,
    ertModelId,
    updatedAt: new Date().toISOString()
  };
  await tx.objectStore('ertInterpretations').put(saved);
  await tx.done;
  return saved;
}

export async function getERTInterpretation(ertModelId) {
  if (typeof ertModelId !== 'string' || !ertModelId.trim()) return undefined;
  const db = await getDB();
  return db.get('ertInterpretations', ertModelId);
}

export async function deleteERTInterpretation(ertModelId) {
  if (typeof ertModelId !== 'string' || !ertModelId.trim()) {
    throw new Error('An associated ERT model ID is required.');
  }
  const db = await getDB();
  await db.delete('ertInterpretations', ertModelId);
}

export async function saveERTFieldReadings(surveyId, readings) {
  if (typeof surveyId !== 'string' || !surveyId.trim()) {
    throw new Error('An ERT survey/line ID is required for field readings.');
  }
  const validated = validateERTMeasurements(readings);
  const db = await getDB();
  const saved = validated.map(reading => ({
    ...reading,
    id: makeId(),
    surveyId: surveyId.trim(),
    recordedAt: reading.recordedAt || new Date().toISOString()
  }));
  const tx = db.transaction('ertFieldReadings', 'readwrite');
  for (const record of saved) await tx.store.add(record);
  await tx.done;
  return saved;
}

export async function listERTFieldReadings(surveyId) {
  const db = await getDB();
  const records = await db.getAll('ertFieldReadings');
  return surveyId == null ? records : records.filter(record => record.surveyId === surveyId);
}

export async function deleteERTFieldReadings(surveyId) {
  if (typeof surveyId !== 'string' || !surveyId.trim()) {
    throw new Error('An ERT survey/line ID is required.');
  }
  const db = await getDB();
  const tx = db.transaction('ertFieldReadings', 'readwrite');
  const records = await tx.store.getAll();
  for (const record of records) {
    if (record.surveyId === surveyId) await tx.store.delete(record.id);
  }
  await tx.done;
}
