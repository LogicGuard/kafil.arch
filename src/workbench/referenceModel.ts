import sourceCatalog from './architecture-source-catalog.json';

export interface SourceModule {
  canonicalId: string;
  sourceId: string;
  layer: 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7';
  sourceName: string;
  sourceMission: string;
  sourceAlgorithmOrStack: string;
  sourceSlaOrTarget: string;
  implementationClass:
    | 'RESTRICTED_REDESIGN'
    | 'ALLOWED_WITH_GUARDS'
    | 'AUTHORIZED_DEFENSIVE_ONLY'
    | 'GUARDED_HIGH_LEVEL'
    | 'GUARDED_HUMAN_GOVERNED'
    | 'EXCLUDE_OPERATIONAL_IMPLEMENTATION';
  implementationBoundary: string;
  engineeringStatus: string;
  provenance: {
    type: string;
    repository: string;
    ref: string;
    path: string;
    sourceBlobSha: string;
    symbol: string;
  };
  notes: string[];
}

interface SourceModuleCatalog {
  catalogId: string;
  version: string;
  status: string;
  count: number;
  layerCounts: Record<string, number>;
  modules: SourceModule[];
}

export const KAFIL_SOURCE_MODULE_CATALOG = sourceCatalog as unknown as SourceModuleCatalog;
export const KAFIL_SOURCE_MODULES = KAFIL_SOURCE_MODULE_CATALOG.modules;

export function getSourceModulesForLayer(layerCode: string): SourceModule[] {
  return KAFIL_SOURCE_MODULES.filter((module) => module.layer === layerCode);
}

export function getImplementationClassLabel(value: SourceModule['implementationClass']): string {
  const labels: Record<SourceModule['implementationClass'], string> = {
    RESTRICTED_REDESIGN: 'نیازمند بازطراحی محدودشده',
    ALLOWED_WITH_GUARDS: 'مجاز با کنترل‌های الزامی',
    AUTHORIZED_DEFENSIVE_ONLY: 'صرفاً دفاعی و مجاز',
    GUARDED_HIGH_LEVEL: 'تحلیل کلان با کنترل',
    GUARDED_HUMAN_GOVERNED: 'حاکمیت انسانی الزامی',
    EXCLUDE_OPERATIONAL_IMPLEMENTATION: 'مستثنا از پیاده‌سازی عملیاتی',
  };
  return labels[value];
}

export function getImplementationClassTone(
  value: SourceModule['implementationClass'],
): 'good' | 'warning' | 'info' | 'neutral' {
  if (value === 'ALLOWED_WITH_GUARDS' || value === 'GUARDED_HUMAN_GOVERNED') return 'good';
  if (value === 'RESTRICTED_REDESIGN' || value === 'EXCLUDE_OPERATIONAL_IMPLEMENTATION') return 'warning';
  if (value === 'AUTHORIZED_DEFENSIVE_ONLY' || value === 'GUARDED_HIGH_LEVEL') return 'info';
  return 'neutral';
}
