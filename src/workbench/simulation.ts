export interface ServiceContinuityParameters {
  demandIndex: number;
  capacityShockPercent: number;
  recoveryPointsPerPeriod: number;
  reserveCapacityPercent: number;
  horizonPeriods: number;
}

export interface ServiceContinuityPoint {
  period: number;
  demand: number;
  availableCapacity: number;
  servedDemand: number;
  shortfall: number;
  continuityPercent: number;
}

export interface ServiceContinuityMetrics {
  averageContinuityPercent: number;
  firstPeriodRecovered: number | null;
  peakShortfall: number;
  totalUnservedDemand: number;
  endingCapacity: number;
}

export interface ServiceContinuityResult {
  engine: 'KASW-Browser-Preview/0.1.0';
  modelId: 'SIM-SERVICE-CONTINUITY-001';
  deterministic: true;
  calibrated: false;
  parameters: ServiceContinuityParameters;
  series: ServiceContinuityPoint[];
  metrics: ServiceContinuityMetrics;
  assumptions: string[];
  limitations: string[];
}

export const DEFAULT_SIMULATION_PARAMETERS: ServiceContinuityParameters = {
  demandIndex: 84,
  capacityShockPercent: 28,
  recoveryPointsPerPeriod: 8,
  reserveCapacityPercent: 12,
  horizonPeriods: 24,
};

function validateParameters(parameters: ServiceContinuityParameters): void {
  const checks: Array<[string, number, number, number]> = [
    ['demandIndex', parameters.demandIndex, 1, 150],
    ['capacityShockPercent', parameters.capacityShockPercent, 0, 80],
    ['recoveryPointsPerPeriod', parameters.recoveryPointsPerPeriod, 0, 25],
    ['reserveCapacityPercent', parameters.reserveCapacityPercent, 0, 40],
    ['horizonPeriods', parameters.horizonPeriods, 4, 48],
  ];

  for (const [name, value, minimum, maximum] of checks) {
    if (!Number.isFinite(value) || value < minimum || value > maximum) {
      throw new RangeError(name + ' must be between ' + minimum + ' and ' + maximum + '.');
    }
  }
  if (!Number.isInteger(parameters.horizonPeriods)) {
    throw new RangeError('horizonPeriods must be an integer.');
  }
}

export function simulateServiceContinuity(
  parameters: ServiceContinuityParameters = DEFAULT_SIMULATION_PARAMETERS,
): ServiceContinuityResult {
  validateParameters(parameters);

  const targetCapacity = 100 + parameters.reserveCapacityPercent;
  let capacity = targetCapacity * (1 - parameters.capacityShockPercent / 100);
  const series: ServiceContinuityPoint[] = [];

  for (let period = 1; period <= parameters.horizonPeriods; period += 1) {
    const availableCapacity = Math.min(targetCapacity, capacity);
    const servedDemand = Math.min(parameters.demandIndex, availableCapacity);
    const shortfall = Math.max(0, parameters.demandIndex - servedDemand);
    const continuityPercent =
      parameters.demandIndex === 0 ? 100 : (servedDemand / parameters.demandIndex) * 100;

    series.push({
      period,
      demand: parameters.demandIndex,
      availableCapacity,
      servedDemand,
      shortfall,
      continuityPercent,
    });

    capacity = Math.min(targetCapacity, availableCapacity + parameters.recoveryPointsPerPeriod);
  }

  const recoveredPoint = series.find((point) => point.continuityPercent >= 99.5);
  const totalUnservedDemand = series.reduce((total, point) => total + point.shortfall, 0);
  const peakShortfall = series.reduce(
    (maximum, point) => Math.max(maximum, point.shortfall),
    0,
  );
  const averageContinuityPercent =
    series.reduce((total, point) => total + point.continuityPercent, 0) / series.length;

  return {
    engine: 'KASW-Browser-Preview/0.1.0',
    modelId: 'SIM-SERVICE-CONTINUITY-001',
    deterministic: true,
    calibrated: false,
    parameters: { ...parameters },
    series,
    metrics: {
      averageContinuityPercent,
      firstPeriodRecovered: recoveredPoint?.period ?? null,
      peakShortfall,
      totalUnservedDemand,
      endingCapacity: series[series.length - 1]?.availableCapacity ?? 0,
    },
    assumptions: [
      'واحدها شاخص‌های بدون‌بُعد و مصنوعی هستند؛ هیچ مقدار عملیاتی واقعی وارد مدل نشده است.',
      'تقاضا در طول افق ثابت و ظرفیت هدف پس از شوک ثابت فرض شده است.',
      'بازیابی ظرفیت در هر دوره خطی و قطعی است.',
      'ظرفیت ذخیره به ظرفیت هدف اضافه می‌شود و به‌عنوان ظرفیت قابل‌استفاده مدل شده است.',
    ],
    limitations: [
      'این پیش‌نمایش مرورگری کالیبره یا مستقلاً اعتبارسنجی نشده است.',
      'وابستگی‌های شبکه‌ای، محدودیت منابع، هزینه و تأخیرهای واقعی در مدل نیستند.',
      'نتیجه صرفاً برای نمایش گردش‌کار و مقایسه پارامترهای مصنوعی است؛ پیش‌بینی یا توصیه عملیاتی نیست.',
    ],
  };
}
