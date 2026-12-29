import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SIMULATION_PARAMETERS,
  simulateServiceContinuity,
} from './simulation';

test('no capacity shock keeps full service continuity', () => {
  const result = simulateServiceContinuity({
    ...DEFAULT_SIMULATION_PARAMETERS,
    demandIndex: 80,
    capacityShockPercent: 0,
    reserveCapacityPercent: 0,
  });
  assert.equal(result.metrics.averageContinuityPercent, 100);
  assert.equal(result.metrics.firstPeriodRecovered, 1);
  assert.equal(result.series.length, DEFAULT_SIMULATION_PARAMETERS.horizonPeriods);
});

test('capacity shock creates a transparent shortfall and subsequent recovery', () => {
  const result = simulateServiceContinuity({
    demandIndex: 84,
    capacityShockPercent: 40,
    recoveryPointsPerPeriod: 10,
    reserveCapacityPercent: 10,
    horizonPeriods: 12,
  });
  assert.ok(result.metrics.peakShortfall > 0);
  assert.ok(result.metrics.totalUnservedDemand > 0);
  assert.ok(result.metrics.firstPeriodRecovered !== null);
  assert.equal(result.series.at(-1)?.continuityPercent, 100);
  assert.equal(result.calibrated, false);
});

test('insufficient recovery preserves an unresolved service gap', () => {
  const result = simulateServiceContinuity({
    demandIndex: 120,
    capacityShockPercent: 70,
    recoveryPointsPerPeriod: 0,
    reserveCapacityPercent: 0,
    horizonPeriods: 8,
  });
  assert.equal(result.metrics.firstPeriodRecovered, null);
  assert.ok(result.metrics.peakShortfall > 0);
});

test('invalid parameter ranges are rejected', () => {
  assert.throws(
    () =>
      simulateServiceContinuity({
        ...DEFAULT_SIMULATION_PARAMETERS,
        capacityShockPercent: 95,
      }),
    RangeError,
  );
});
