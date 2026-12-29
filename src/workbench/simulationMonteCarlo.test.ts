import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MONTE_CARLO_OPTIONS,
  runServiceContinuityMonteCarlo,
} from './simulationMonteCarlo';
import { DEFAULT_SIMULATION_PARAMETERS } from './simulation';

test('Monte Carlo preview is reproducible for the same seed and inputs', () => {
  const first = runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, DEFAULT_MONTE_CARLO_OPTIONS);
  const second = runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, DEFAULT_MONTE_CARLO_OPTIONS);
  assert.deepEqual(first, second);
  assert.equal(first.deterministicFromSeed, true);
  assert.equal(first.calibrated, false);
});

test('Monte Carlo percentile bounds are ordered and histogram counts reconcile', () => {
  const result = runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, {
    ...DEFAULT_MONTE_CARLO_OPTIONS,
    iterations: 120,
  });
  assert.ok(result.p10ContinuityPercent <= result.medianContinuityPercent);
  assert.ok(result.medianContinuityPercent <= result.p90ContinuityPercent);
  assert.equal(result.distribution.reduce((sum, bin) => sum + bin.count, 0), 120);
  assert.ok(result.probabilityBelow95Percent >= 0 && result.probabilityBelow95Percent <= 100);
});

test('different seeds produce different uncertainty samples', () => {
  const first = runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, {
    ...DEFAULT_MONTE_CARLO_OPTIONS,
    iterations: 80,
    seed: 42,
  });
  const second = runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, {
    ...DEFAULT_MONTE_CARLO_OPTIONS,
    iterations: 80,
    seed: 43,
  });
  assert.notDeepEqual(first.distribution, second.distribution);
});

test('Monte Carlo bounds reject invalid iterations and seed', () => {
  assert.throws(
    () => runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, { ...DEFAULT_MONTE_CARLO_OPTIONS, iterations: 5 }),
    RangeError,
  );
  assert.throws(
    () => runServiceContinuityMonteCarlo(DEFAULT_SIMULATION_PARAMETERS, { ...DEFAULT_MONTE_CARLO_OPTIONS, seed: 0 }),
    RangeError,
  );
});
