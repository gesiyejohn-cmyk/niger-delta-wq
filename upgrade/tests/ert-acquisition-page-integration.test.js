import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('geophysics page exposes separate raw four-electrode ERT acquisition and inverted-model import', async () => {
  const source = await readFile(new URL('../src/pages/GeophysicsPage.jsx', import.meta.url), 'utf8');
  assert.match(source, /calculateERTMeasurement/);
  assert.match(source, /saveERTFieldReadings/);
  assert.match(source, /listERTFieldReadings/);
  assert.match(source, /ertFieldReadingsToCSV/);
  assert.match(source, /Export field readings CSV/);
  assert.match(source, /\['A', 'B', 'M', 'N'\]/);
  assert.match(source, /Electrode \{key\} position/);
  assert.match(source, /Save raw ERT field readings/);
  assert.match(source, /Import an inverted ERT model/);
  assert.match(source, /raw field observations, not an inverted subsurface model/);
});


test('geophysics page exposes evidence-led manual ERT geological interpretation', async () => {
  const page = await readFile(new URL('../src/pages/GeophysicsPage.jsx', import.meta.url), 'utf8');
  const editor = await readFile(new URL('../src/pages/ERTGeologicalInterpretation.jsx', import.meta.url), 'utf8');
  assert.match(page, /ERTGeologicalInterpretation/);
  assert.match(page, /model={activeERTModel}/);
  assert.match(editor, /validateGeologicalInterpretation/);
  assert.match(editor, /saveERTInterpretation/);
  assert.match(editor, /confidence/);
  assert.match(editor, /aquiferPotential/);
  assert.match(editor, /Evidence \/ correlation notes/);
  assert.match(editor, /Resistivity values do not automatically determine lithology/);
  assert.match(editor, /aria-label="Provisional interpreted geological cross-section/);
  assert.match(editor, /manual interpretation overlay, not an ERT inversion/);
  assert.match(editor, /Record the basis for this interpretation/);
});

test('ERT imported point plot provides bounded zoom, background pan and accessible reset while retaining point selection', async () => {
  const source = await readFile(new URL('../src/pages/GeophysicsPage.jsx', import.meta.url), 'utf8');
  assert.match(source, /Zoom in ERT point plot/);
  assert.match(source, /Zoom out ERT point plot/);
  assert.match(source, /Reset view/);
  assert.match(source, /Math\.max\(1, Math\.min\(4,/);
  assert.match(source, /onPointerDown={startERTPlotPan}/);
  assert.match(source, /onPointerMove={moveERTPlotPan}/);
  assert.match(source, /onPointerUp={endERTPlotPan}/);
  assert.match(source, /onPointerCancel={endERTPlotPan}/);
  assert.match(source, /touchAction: 'none'/);
  assert.match(source, /onPointerDown={event => event\.stopPropagation\(\)}/);
  assert.ok(source.includes('onClick={() => setSelectedCell(cell)}'));
  assert.match(source, /drag the plot background to pan/i);
});
