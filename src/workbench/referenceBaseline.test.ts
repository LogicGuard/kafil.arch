import test from 'node:test';
import assert from 'node:assert/strict';
import baseline from './reference-baseline.json';

test('application uses a pinned two-repository baseline snapshot', () => {
  assert.equal(baseline.snapshotId, 'KAFIL-BASELINE-2026-12-29-001');
  assert.match(baseline.repositories.application.commitSha, /^[a-f0-9]{40}$/);
  assert.match(baseline.repositories.architecture.commitSha, /^[a-f0-9]{40}$/);
  assert.equal(baseline.repositories.architecture.name, 'kafil-system-architecture');
});

test('snapshot declares read-only and isolated simulation constraints', () => {
  assert.equal(baseline.constraints.repositoryImportMode, 'READ_ONLY_PINNED_SNAPSHOT');
  assert.equal(baseline.constraints.operationalKafilNetworkAccess, false);
  assert.equal(baseline.constraints.externalActuation, false);
  assert.equal(baseline.constraints.humanReviewForConsequentialUse, true);
  assert.equal(baseline.sourceArtifacts.length, 11);
  assert.equal(baseline.sourceArtifacts.find((artifact) => artifact.artifactId === 'KAFIL-CAT-MODULES-0001')?.itemCount, 69);
  assert.equal(baseline.sourceArtifacts.find((artifact) => artifact.artifactId === 'KAFIL-SYSML-MANIFEST-0001')?.itemCount, 47);
  assert.equal(baseline.sourceArtifacts.find((artifact) => artifact.artifactId === 'KAFIL-SYSTEM-DECOMPOSITION-0001')?.itemCount, 15);
  assert.equal(baseline.sourceArtifacts.find((artifact) => artifact.artifactId === 'KAFIL-DIAGRAM-SYSML-CANDIDATE-MAP-0001')?.itemCount, 72);
  assert.equal(baseline.sourceArtifacts.find((artifact) => artifact.artifactId === 'KAFIL-SYSML-KNOWLEDGE-CONTRACT-0001')?.itemCount, 1);
});
