import test from 'node:test';
import assert from 'node:assert/strict';
import { PARAMETER_REGISTRY } from '../src/engine/parameters.js';
import { availableUnits, toCanonical } from '../src/engine/units.js';
import { readFileSync } from 'node:fs';

const editor = readFileSync(new URL('../src/pages/SampleEditor.jsx', import.meta.url), 'utf8');

test('E. coli is registered as a microbiological parameter with a WHO non-detection objective', () => {
  const definition = PARAMETER_REGISTRY.ecoli;
  assert.ok(definition);
  assert.equal(definition.group, 'microbiological');
  assert.equal(definition.who.max, 0);
  assert.equal(definition.son, null, 'do not assume a national objective without verified current NIS text');
});

test('E. coli is available in the sample editor and is not classified as a chemical concentration', () => {
  assert.match(editor, /\['microbiological', 'Microbiological parameters'\]/);
  assert.match(editor, /Object\.entries\(PARAMETER_REGISTRY\)/);
  assert.deepEqual(availableUnits('ecoli'), ['CFU/100 mL', 'MPN/100 mL']);
});

test('E. coli preserves the laboratory reporting method and count per 100 mL', () => {
  for (const unit of availableUnits('ecoli')) {
    assert.deepEqual(toCanonical('ecoli', 3, unit), {
      canonical: 3, unit, enteredUnit: unit
    });
  }
  assert.equal(toCanonical('ecoli', 0, 'CFU/100 mL').canonical, 0);
  assert.throws(() => toCanonical('ecoli', -1, 'CFU/100 mL'), /cannot be negative/);
});

test('missing E. coli remains unmeasured, while a measured zero remains zero', () => {
  assert.deepEqual(toCanonical('ecoli', '', 'CFU/100 mL'), {
    canonical: null, unit: null
  });
  assert.equal(toCanonical('ecoli', 0, 'CFU/100 mL').canonical, 0);
});

test('registry-based CCME WQI treats E. coli as a zero-detection objective', async () => {
  const { computeDualWQI } = await import('../src/engine/wqi.js');
  const absent = computeDualWQI({ ecoli: 0 });
  assert.equal(absent.who.tests, 1);
  assert.equal(absent.who.failedTests, 0);
  assert.equal(absent.who.wqi, 100);
  assert.deepEqual(absent.son.usedParams, [],
    'SON objective remains unconfigured until the current national standard is verified');

  const detected = computeDualWQI({ ecoli: 1 });
  assert.equal(detected.who.tests, 1);
  assert.equal(detected.who.failedTests, 1);
  assert.equal(detected.who.wqi, 0);
  assert.equal(detected.who.failures[0].id, 'ecoli');
});
