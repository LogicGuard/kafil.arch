import test from 'node:test';
import assert from 'node:assert/strict';
import {
  KAFIL_SOURCE_MODULE_CATALOG,
  KAFIL_SOURCE_MODULES,
  getSourceModulesForLayer,
} from './referenceModel';

test('reference module catalog preserves the 69 canonical module records', () => {
  assert.equal(KAFIL_SOURCE_MODULE_CATALOG.catalogId, 'KAFIL-CAT-MODULES-0001');
  assert.equal(KAFIL_SOURCE_MODULES.length, 69);
  assert.equal(new Set(KAFIL_SOURCE_MODULES.map((module) => module.canonicalId)).size, 69);
});

test('reference module counts reconcile to the layer inventory', () => {
  for (const [layer, expectedCount] of Object.entries(KAFIL_SOURCE_MODULE_CATALOG.layerCounts)) {
    assert.equal(getSourceModulesForLayer(layer).length, expectedCount, layer);
  }
});

test('every imported module keeps an explicit implementation boundary and source status', () => {
  for (const module of KAFIL_SOURCE_MODULES) {
    assert.ok(module.implementationBoundary.length > 0, module.canonicalId);
    assert.equal(module.engineeringStatus, 'SOURCE_IMPORTED_NOT_DESIGN_APPROVED');
    assert.ok(module.provenance.sourceBlobSha.length === 40, module.canonicalId);
  }
});
