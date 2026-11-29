const DATASET_METADATA = Object.freeze({
  synthetic: {
    source: 'synthetic_training_example',
    note: 'SYNTHETIC TRAINING DATA - NOT FIELD OBSERVATIONS',
    filenamePrefix: 'synthetic-training'
  },
  saved: {
    source: 'saved_sample_registry',
    note: 'Saved sample registry; field provenance not independently verified',
    filenamePrefix: 'saved-sample-registry'
  }
});

const csvCell = value => {
  let text = String(value ?? '');
  if (typeof value === 'string' && /^\\s*[=+\\-@]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
};

const EXPORT_COLUMNS = [
  'record_type', 'dataset_source', 'dataset_note', 'sample_count', 'parameter',
  'crs', 'method', 'idw_power', 'max_neighbours', 'max_distance_m',
  'grid_rows', 'grid_columns', 'row', 'column', 'easting_m', 'northing_m',
  'interpolated_value', 'status', 'neighbours_used'
];

export function buildIDWGridCSV(result) {
  if (!result || !Array.isArray(result.cells)) {
    throw new Error('A calculated IDW grid is required for export.');
  }
  const dataset = result.synthetic === true ? DATASET_METADATA.synthetic : DATASET_METADATA.saved;
  const metadata = [
    dataset.source,
    dataset.note,
    result.sampleCount,
    result.parameter,
    'EPSG:' + result.epsg,
    result.method,
    result.power,
    result.neighbours,
    result.maxDistance,
    result.rows,
    result.columns
  ];
  const metadataRow = ['metadata', ...metadata, '', '', '', '', '', '', ''];
  const cellRows = result.cells.map(cell => [
    'cell',
    ...metadata,
    cell.row,
    cell.col,
    cell.x,
    cell.y,
    cell.value ?? '',
    cell.status,
    cell.used
  ]);
  return [EXPORT_COLUMNS, metadataRow, ...cellRows]
    .map(row => row.map(csvCell).join(','))
    .join('\\r\\n');
}

export function getIDWGridExportFilename(result) {
  const dataset = result?.synthetic === true ? DATASET_METADATA.synthetic : DATASET_METADATA.saved;
  const parameter = String(result?.parameter ?? 'parameter').replace(/[^a-z0-9_-]/gi, '_');
  const epsg = String(result?.epsg ?? 'unknown').replace(/[^a-z0-9_-]/gi, '_');
  return 'ndwq-' + dataset.filenamePrefix + '-idw-' + parameter + '-EPSG' + epsg + '.csv';
}
