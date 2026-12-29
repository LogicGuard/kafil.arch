import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCsv, parseCsvRecords } from './csvParser';

const readSourceCsv = (name: string): string =>
  readFileSync(new URL('./' + name, import.meta.url), 'utf8');

test('CSV parser handles BOM, escaped quotes, commas, CRLF and quoted newlines', () => {
  const source = '\uFEFFname,description,notes\r\n"Widget, A","A ""quoted"" phrase","first line\r\nsecond line"\r\n';
  const rows = parseCsv(source);
  assert.deepEqual(rows[0], ['name', 'description', 'notes']);
  assert.deepEqual(rows[1], ['Widget, A', 'A "quoted" phrase', 'first line\nsecond line']);
  const records = parseCsvRecords(source);
  assert.equal(records[0].name, 'Widget, A');
});

test('canonical module-to-system CSV contains 69 unique module allocations and reconciles to source gates', () => {
  const rows = parseCsvRecords(readSourceCsv('module-to-system-allocation.csv'));
  assert.equal(rows.length, 69);
  assert.equal(new Set(rows.map((row) => row.canonical_module_id)).size, 69);
  const counts: Record<string, number> = {};
  for (const row of rows) counts[row.implementation_gate] = (counts[row.implementation_gate] ?? 0) + 1;
  assert.deepEqual(counts, {
    RESTRICTED_REDESIGN: 20,
    ALLOWED_WITH_GUARDS: 23,
    AUTHORIZED_DEFENSIVE_ONLY: 2,
    GUARDED_HIGH_LEVEL: 18,
    GUARDED_HUMAN_GOVERNED: 5,
    EXCLUDE_OPERATIONAL_IMPLEMENTATION: 1,
  });
});

test('interface and diagram mapping CSV inventories contain 15 and 72 records', () => {
  const interfaces = parseCsvRecords(readSourceCsv('system-interface-register.csv'));
  const diagrams = parseCsvRecords(readSourceCsv('diagram-to-sysml-package-candidate-map.csv'));
  assert.equal(interfaces.length, 15);
  assert.equal(diagrams.length, 72);
  assert.ok(diagrams.every((row) => row.visual_review_status === 'NOT_VISUALLY_REVIEWED'));
  assert.ok(diagrams.every((row) => row.semantic_conformance_status === 'NOT_MODEL_CONFORMANCE_VALIDATED'));
});

test('service dependency register contains 38 entries', () => {
  const rows = parseCsvRecords(readSourceCsv('service-dependency-matrix.csv'));
  assert.equal(rows.length, 38);
  assert.equal(new Set(rows.map((row) => row.service_id)).size, 38);
});

test('requirement digital thread contains 85 registered rows', () => {
  const rows = parseCsvRecords(readSourceCsv('requirement-digital-thread.csv'));
  assert.equal(rows.length, 85);
});
