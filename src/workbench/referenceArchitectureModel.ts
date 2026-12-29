import manifestJson from './sysml-model-manifest.json';
import decompositionJson from './system-decomposition.json';
import serviceCatalogJson from './candidate-service-catalog.json';
import serviceProfilesJson from './candidate-service-operating-profiles.json';
import moduleSystemAllocationText from './module-to-system-allocation.csv?raw';
import systemInterfaceRegisterText from './system-interface-register.csv?raw';
import diagramSysMLCandidateMapText from './diagram-to-sysml-package-candidate-map.csv?raw';
import serviceDependencyMatrixText from './service-dependency-matrix.csv?raw';
import { KAFIL_SOURCE_MODULES, type SourceModule } from './referenceModel';

export interface SysMLModelPackage {
  package: string;
  path: string;
  dependsOn: string[];
  purpose: string;
}

export interface SysMLModelManifest {
  manifestId: string;
  version: string;
  language: string;
  languageReference: string;
  parserValidationStatus: string;
  semanticValidationStatus: string;
  toolchain: {
    parser: string;
    version: string | null;
    validationRunId: string | null;
    lastSuccessfulRunId: string | null;
    lastSuccessfulCommit: string | null;
  };
  packages: SysMLModelPackage[];
}

export interface KafilSystemPartition {
  partitionId: string;
  name: string;
  systemIds: string[];
  status: string;
}

export interface KafilLogicalSystem {
  systemId: string;
  name: string;
  partition: string;
  primaryFunctionalAlignment: string[];
  maturity: string;
  mission: string;
  includedResponsibilities: string[];
  explicitExclusions: string[];
  logicalInputs: string[];
  logicalOutputs: string[];
  candidateServices: string[];
  allocationNote: string;
  detailedDesignStatus: string;
  detailedDesignDocument: string;
  componentRegister: string;
  interfaceRegister: string;
  logicalComponentCount: number;
  logicalInterfaceCount: number;
}

export interface KafilSystemDecomposition {
  catalogueId: string;
  version: string;
  status: string;
  systemOfInterest: string;
  partitions: KafilSystemPartition[];
  systems: KafilLogicalSystem[];
  definitionCoverageStatus: string;
  ownerAcceptanceStatus: string;
}

export interface CandidateService {
  candidateServiceId: string;
  name: string;
  proposedBoundedContext: string;
  primaryFunctionalLayer: string;
  sourceModuleIds: string[];
  responsibility: string;
  implementationGate: string;
  implementationBoundary: string;
  deploymentProfile: string;
  status: string;
  boundaryDisposition: string;
}

export interface CandidateServiceCatalog {
  catalogId: string;
  version: string;
  status: string;
  services: CandidateService[];
  f0Capabilities: unknown[];
}

export interface ServiceOperatingProfile {
  serviceId: string;
  serviceName: string;
  contextCandidate: string;
  primaryLayer: string;
  sourceModuleIds: string[];
  implementationGate: string;
  boundary: string;
  candidateDependencies: string[];
  runtimeProfile: string;
  status: string;
  ownerAppointmentStatus: string;
}

export interface CsvRecord {
  [key: string]: string;
}

export const KAFIL_SYSML_MANIFEST = manifestJson as unknown as SysMLModelManifest;
export const KAFIL_SYSTEM_DECOMPOSITION = decompositionJson as unknown as KafilSystemDecomposition;
export const KAFIL_CANDIDATE_SERVICE_CATALOG = serviceCatalogJson as unknown as CandidateServiceCatalog;
export const KAFIL_SERVICE_OPERATING_PROFILES = serviceProfilesJson as unknown as {
  catalogId: string;
  version: string;
  status: string;
  services: ServiceOperatingProfile[];
};

export function parseCsv(text: string): string[][] {
  const normalized = text.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;

  for (let index = 0; index < normalized.length; index += 1) {
    const character = normalized[index];

    if (quoted) {
      if (character === '"' && normalized[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else if (character === '\r' && normalized[index + 1] === '\n') {
        field += '\n';
        index += 1;
      } else {
        field += character;
      }
      continue;
    }

    if (character === '"') {
      quoted = true;
    } else if (character === ',') {
      row.push(field);
      field = '';
    } else if (character === '\n') {
      row.push(field.replace(/\r$/, ''));
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += character;
    }
  }

  if (quoted) {
    throw new Error('CSV input ended inside a quoted field.');
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.replace(/\r$/, ''));
    if (row.some((value) => value.length > 0)) rows.push(row);
  }

  return rows;
}

export function parseCsvRecords(text: string): CsvRecord[] {
  const rows = parseCsv(text);
  if (rows.length === 0) return [];
  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).map((row) => {
    const record: CsvRecord = {};
    headers.forEach((header, index) => {
      record[header] = row[index] ?? '';
    });
    return record;
  });
}

export const KAFIL_MODULE_SYSTEM_ALLOCATIONS = parseCsvRecords(moduleSystemAllocationText);
export const KAFIL_SYSTEM_INTERFACES = parseCsvRecords(systemInterfaceRegisterText);
export const KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP = parseCsvRecords(diagramSysMLCandidateMapText);
export const KAFIL_SERVICE_DEPENDENCIES = parseCsvRecords(serviceDependencyMatrixText);

const allocationByCanonicalModule = new Map(
  KAFIL_MODULE_SYSTEM_ALLOCATIONS.map((record) => [record.canonical_module_id, record]),
);
const systemById = new Map(KAFIL_SYSTEM_DECOMPOSITION.systems.map((system) => [system.systemId, system]));
const sourceModuleById = new Map(KAFIL_SOURCE_MODULES.map((module) => [module.canonicalId, module]));

export function getAllocationForModule(canonicalModuleId: string): CsvRecord | undefined {
  return allocationByCanonicalModule.get(canonicalModuleId);
}

export function getSystemForModule(canonicalModuleId: string): KafilLogicalSystem | undefined {
  const allocation = getAllocationForModule(canonicalModuleId);
  return allocation ? systemById.get(allocation.primary_system_candidate_id) : undefined;
}

export function getSourceModuleForAllocation(record: CsvRecord): SourceModule | undefined {
  return sourceModuleById.get(record.canonical_module_id);
}

export function getPackagesByDependency(packageName: string): SysMLModelPackage[] {
  return KAFIL_SYSML_MANIFEST.packages.filter((entry) => entry.dependsOn.includes(packageName));
}

export function getExternalSysMLDependencies(): Array<{ packageName: string; dependency: string }> {
  const packageNames = new Set(KAFIL_SYSML_MANIFEST.packages.map((entry) => entry.package));
  return KAFIL_SYSML_MANIFEST.packages.flatMap((entry) =>
    entry.dependsOn
      .filter((dependency) => !packageNames.has(dependency))
      .map((dependency) => ({ packageName: entry.package, dependency })),
  );
}

export function getSystemModules(systemId: string): Array<{ module: SourceModule; allocation: CsvRecord }> {
  return KAFIL_MODULE_SYSTEM_ALLOCATIONS.flatMap((allocation) => {
    if (allocation.primary_system_candidate_id !== systemId) return [];
    const module = sourceModuleById.get(allocation.canonical_module_id);
    return module ? [{ module, allocation }] : [];
  });
}
