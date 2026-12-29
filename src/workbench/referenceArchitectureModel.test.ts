import test from 'node:test';
import assert from 'node:assert/strict';
import {
  KAFIL_CANDIDATE_SERVICE_CATALOG,
  KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP,
  KAFIL_MODULE_SYSTEM_ALLOCATIONS,
  KAFIL_SERVICE_DEPENDENCIES,
  KAFIL_SERVICE_OPERATING_PROFILES,
  KAFIL_SYSML_MANIFEST,
  KAFIL_SYSTEM_DECOMPOSITION,
  KAFIL_SYSTEM_INTERFACES,
  getExternalSysMLDependencies,
  getSystemForModule,
  getSystemModules,
  parseCsv,
  parseCsvRecords,
} from './referenceArchitectureModel';

test('the current SysML manifest contains 47 unique package entries', () => {
  assert.equal(KAFIL_SYSML_MANIFEST.packages.length, 47);
  assert.equal(new Set(KAFIL_SYSML_MANIFEST.packages.map((entry) => entry.package)).size, 47);
  const packageNames = new Set(KAFIL_SYSML_MANIFEST.packages.map((entry) => entry.package));
  const unresolved = KAFIL_SYSML_MANIFEST.packages.flatMap((entry) =>
    entry.dependsOn.filter((dependency) => !packageNames.has(dependency)),
  );
  assert.deepEqual(unresolved, ['VerificationCases library', 'VerificationCases library']);
  assert.equal(getExternalSysMLDependencies().length, 2);
});

test('system decomposition reconciles 15 candidates across three partitions', () => {
  assert.equal(KAFIL_SYSTEM_DECOMPOSITION.systems.length, 15);
  assert.deepEqual(
    KAFIL_SYSTEM_DECOMPOSITION.partitions.map((partition) => partition.systemIds.length),
    [7, 6, 2],
  );
  const systemIds = new Set(KAFIL_SYSTEM_DECOMPOSITION.systems.map((system) => system.systemId));
  for (const partition of KAFIL_SYSTEM_DECOMPOSITION.partitions) {
    for (const systemId of partition.systemIds) assert.ok(systemIds.has(systemId), systemId);
  }
  assert.equal(KAFIL_SYSTEM_DECOMPOSITION.ownerAcceptanceStatus, 'PENDING_SYSTEM_OWNER_AND_DOMAIN_REVIEW');
});

test('69 module allocations resolve canonical source modules and proposed systems', () => {
  assert.equal(KAFIL_MODULE_SYSTEM_ALLOCATIONS.length, 69);
  assert.equal(new Set(KAFIL_MODULE_SYSTEM_ALLOCATIONS.map((row) => row.canonical_module_id)).size, 69);
  for (const row of KAFIL_MODULE_SYSTEM_ALLOCATIONS) {
    assert.ok(getSystemForModule(row.canonical_module_id), row.canonical_module_id);
    assert.ok(getSystemModules(row.primary_system_candidate_id).length > 0, row.primary_system_candidate_id);
  }
});

test('implementation gate counts are preserved exactly from the source register', () => {
  const actual: Record<string, number> = {};
  for (const row of KAFIL_MODULE_SYSTEM_ALLOCATIONS) {
    actual[row.implementation_gate] = (actual[row.implementation_gate] ?? 0) + 1;
  }
  assert.deepEqual(actual, {
    RESTRICTED_REDESIGN: 20,
    ALLOWED_WITH_GUARDS: 23,
    AUTHORIZED_DEFENSIVE_ONLY: 2,
    GUARDED_HIGH_LEVEL: 18,
    GUARDED_HUMAN_GOVERNED: 5,
    EXCLUDE_OPERATIONAL_IMPLEMENTATION: 1,
  });
});

test('service catalogue, operating profiles and dependency matrix reconcile to 38 candidates', () => {
  assert.equal(KAFIL_CANDIDATE_SERVICE_CATALOG.services.length, 38);
  assert.equal(KAFIL_SERVICE_OPERATING_PROFILES.services.length, 38);
  assert.equal(KAFIL_SERVICE_DEPENDENCIES.length, 38);
  assert.equal(new Set(KAFIL_SERVICE_OPERATING_PROFILES.services.map((service) => service.serviceId)).size, 38);
});

test('interface and diagram-to-SysML trace registers retain their review gates', () => {
  assert.equal(KAFIL_SYSTEM_INTERFACES.length, 15);
  assert.equal(KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP.length, 72);
  assert.ok(KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP.every((row) => row.visual_review_status === 'NOT_VISUALLY_REVIEWED'));
  assert.ok(KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP.every((row) => row.semantic_conformance_status === 'NOT_MODEL_CONFORMANCE_VALIDATED'));
});

test('CSV parser handles escaped quotes, commas, CRLF and quoted newlines', () => {
  const source = '\uFEFFname,description,notes\r\n"Widget, A","A ""quoted"" phrase","first line\nsecond line"\r\n';
  const rows = parseCsv(source);
  assert.deepEqual(rows[0], ['name', 'description', 'notes']);
  assert.deepEqual(rows[1], ['Widget, A', 'A "quoted" phrase', 'first line\nsecond line']);
  const records = parseCsvRecords(source);
  assert.equal(records[0].name, 'Widget, A');
});
