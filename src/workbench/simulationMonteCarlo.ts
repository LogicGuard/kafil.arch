import {
  simulateServiceContinuity,
  type ServiceContinuityParameters,
} from './simulation';

export interface MonteCarloOptions {
  iterations: number;
  seed: number;
  demandVariabilityPercent: number;
  shockVariabilityPoints: number;
  recoveryVariabilityPercent: number;
}

export interface MonteCarloDistributionBin {
  lowerBound: number;
  upperBound: number;
  count: number;
}

export interface MonteCarloSummary {
  engine: 'KASW-MonteCarlo-BrowserPreview/0.1.0';
  modelId: 'SIM-SERVICE-CONTINUITY-001';
  calibrated: false;
  deterministicFromSeed: true;
  parameters: ServiceContinuityParameters;
  options: MonteCarloOptions;
  meanContinuityPercent: number;
  p10ContinuityPercent: number;
  medianContinuityPercent: number;
  p90ContinuityPercent: number;
  probabilityBelow95Percent: number;
  meanUnservedDemand: number;
  p90UnservedDemand: number;
  medianRecoveryPeriod: number | null;
  distribution: MonteCarloDistributionBin[];
  assumptions: string[];
  limitations: string[];
}

export const DEFAULT_MONTE_CARLO_OPTIONS: MonteCarloOptions = {
  iterations: 250,
  seed: 20261229,
  demandVariabilityPercent: 5,
  shockVariabilityPoints: 10,
  recoveryVariabilityPercent: 15,
};

function validateOptions(options: MonteCarloOptions): void {
  const checks: Array<[string, number, number, number]> = [
    ['iterations', options.iterations, 10, 2000],
    ['seed', options.seed, 1, 2147483647],
    ['demandVariabilityPercent', options.demandVariabilityPercent, 0, 30],
    ['shockVariabilityPoints', options.shockVariabilityPoints, 0, 25],
    ['recoveryVariabilityPercent', options.recoveryVariabilityPercent, 0, 50],
  ];
  for (const [name, value, minimum, maximum] of checks) {
    if (!Number.isFinite(value) || value < minimum || value > maximum) {
      throw new RangeError(name + ' must be between ' + minimum + ' and ' + maximum + '.');
    }
  }
  if (!Number.isInteger(options.iterations) || !Number.isInteger(options.seed)) {
    throw new RangeError('iterations and seed must be integers.');
  }
}

function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function standardNormal(random: () => number): number {
  const first = Math.max(random(), Number.EPSILON);
  const second = random();
  return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);
}

function quantile(values: number[], probability: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((left, right) => left - right);
  const position = (sorted.length - 1) * probability;
  const lowerIndex = Math.floor(position);
  const upperIndex = Math.ceil(position);
  if (lowerIndex === upperIndex) return sorted[lowerIndex];
  const fraction = position - lowerIndex;
  return sorted[lowerIndex] + (sorted[upperIndex] - sorted[lowerIndex]) * fraction;
}

function buildDistribution(values: number[], binCount = 10): MonteCarloDistributionBin[] {
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = Math.max(maximum - minimum, 0.001);
  const bins = Array.from({ length: binCount }, (_, index) => ({
    lowerBound: minimum + (range * index) / binCount,
    upperBound: minimum + (range * (index + 1)) / binCount,
    count: 0,
  }));

  for (const value of values) {
    const index = Math.min(binCount - 1, Math.floor(((value - minimum) / range) * binCount));
    bins[index].count += 1;
  }
  return bins;
}

export function runServiceContinuityMonteCarlo(
  parameters: ServiceContinuityParameters,
  options: MonteCarloOptions = DEFAULT_MONTE_CARLO_OPTIONS,
): MonteCarloSummary {
  validateOptions(options);
  const random = createRandom(options.seed);
  const continuityValues: number[] = [];
  const unservedValues: number[] = [];
  const recoveryPeriods: number[] = [];

  for (let iteration = 0; iteration < options.iterations; iteration += 1) {
    const demandNoise = standardNormal(random) * options.demandVariabilityPercent / 100;
    const shockNoise = standardNormal(random) * options.shockVariabilityPoints;
    const recoveryNoise = standardNormal(random) * options.recoveryVariabilityPercent / 100;

    const sampledParameters: ServiceContinuityParameters = {
      ...parameters,
      demandIndex: Math.max(1, parameters.demandIndex * (1 + demandNoise)),
      capacityShockPercent: Math.min(80, Math.max(0, parameters.capacityShockPercent + shockNoise)),
      recoveryPointsPerPeriod: Math.max(0, parameters.recoveryPointsPerPeriod * (1 + recoveryNoise)),
    };
    const result = simulateServiceContinuity(sampledParameters);
    continuityValues.push(result.metrics.averageContinuityPercent);
    unservedValues.push(result.metrics.totalUnservedDemand);
    if (result.metrics.firstPeriodRecovered !== null) {
      recoveryPeriods.push(result.metrics.firstPeriodRecovered);
    }
  }

  const meanContinuityPercent =
    continuityValues.reduce((sum, value) => sum + value, 0) / continuityValues.length;
  const meanUnservedDemand =
    unservedValues.reduce((sum, value) => sum + value, 0) / unservedValues.length;
  const probabilityBelow95Percent =
    (continuityValues.filter((value) => value < 95).length / continuityValues.length) * 100;

  return {
    engine: 'KASW-MonteCarlo-BrowserPreview/0.1.0',
    modelId: 'SIM-SERVICE-CONTINUITY-001',
    calibrated: false,
    deterministicFromSeed: true,
    parameters: { ...parameters },
    options: { ...options },
    meanContinuityPercent,
    p10ContinuityPercent: quantile(continuityValues, 0.1),
    medianContinuityPercent: quantile(continuityValues, 0.5),
    p90ContinuityPercent: quantile(continuityValues, 0.9),
    probabilityBelow95Percent,
    meanUnservedDemand,
    p90UnservedDemand: quantile(unservedValues, 0.9),
    medianRecoveryPeriod:
      recoveryPeriods.length > 0 ? quantile(recoveryPeriods, 0.5) : null,
    distribution: buildDistribution(continuityValues),
    assumptions: [
      'تمام ورودی‌ها شاخص‌های مصنوعی و تجمیعی هستند.',
      'تغییرپذیری تقاضا، شدت شوک و سرعت بازیابی با توزیع نرمال محدودشده مدل می‌شود.',
      'Seed ثابت، اجرای تکرارپذیر با همین نسخه موتور و پارامترها ایجاد می‌کند.',
      'ساختار مدل پایه و فرض‌های ظرفیت ثابت و بازیابی خطی تغییر نکرده‌اند.',
    ],
    limitations: [
      'این پیش‌نمایش مرورگری کالیبره یا مستقلاً اعتبارسنجی نشده است.',
      'توزیع‌های عدم‌قطعیت illustrative هستند و از داده تاریخی تخمین زده نشده‌اند.',
      'این خروجی برآورد احتمالات عملیاتی نیست و نباید مبنای اجرای واقعی قرار گیرد.',
      'برای اجرای معتبر، Experiment Charter، داده مجاز، مدل کالیبره و worker ایزوله KASW-X لازم است.',
    ],
  };
}
