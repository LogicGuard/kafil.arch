import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Code2,
  Database,
  FileCode2,
  ExternalLink,
  GitBranch,
  Layers3,
  Network,
  Search,
  ShieldAlert,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import {
  KAFIL_CANDIDATE_SERVICE_CATALOG,
  KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP,
  KAFIL_MODULE_SYSTEM_ALLOCATIONS,
  KAFIL_REQUIREMENT_DIGITAL_THREAD,
  KAFIL_SERVICE_DEPENDENCIES,
  KAFIL_SERVICE_OPERATING_PROFILES,
  KAFIL_SYSML_MANIFEST,
  KAFIL_SYSTEM_DECOMPOSITION,
  KAFIL_SYSTEM_INTERFACES,
  getPackagesByDependency,
  getSystemForModule,
  getSystemModules,
} from './referenceArchitectureModel';
import {
  getImplementationClassLabel,
  getImplementationClassTone,
  type SourceModule,
} from './referenceModel';
import { KAFIL_REFERENCE_BASELINE } from './referenceBaseline';

type RegistryTab = 'systems' | 'sysml' | 'modules' | 'interfaces' | 'services' | 'dependencies' | 'requirements' | 'views';

const TABS: Array<{ id: RegistryTab; label: string; icon: typeof Network }> = [
  { id: 'systems', label: 'تجزیه سیستم‌ها', icon: Boxes },
  { id: 'sysml', label: 'بسته‌های SysML', icon: Code2 },
  { id: 'modules', label: 'ردیابی ماژول‌ها', icon: Layers3 },
  { id: 'interfaces', label: 'رجیستری رابط‌ها', icon: ArrowLeftRight },
  { id: 'services', label: 'کاتالوگ سرویس‌ها', icon: Workflow },
  { id: 'dependencies', label: 'توپولوژی وابستگی', icon: Network },
  { id: 'requirements', label: 'نیازمندی و شواهد', icon: ShieldCheck },
  { id: 'views', label: 'نگاشت دیاگرام‌ها', icon: Network },
];

const PARTITION_TONES: Record<string, { border: string; bg: string; text: string }> = {
  DOMAIN_CAPABILITY_SUBSYSTEM: { border: 'border-cyan-200', bg: 'bg-cyan-50', text: 'text-cyan-900' },
  PLATFORM_FOUNDATION_SUBSYSTEM: { border: 'border-violet-200', bg: 'bg-violet-50', text: 'text-violet-900' },
  FEDERATED_EDGE_SUBSYSTEM: { border: 'border-amber-200', bg: 'bg-amber-50', text: 'text-amber-900' },
};

function RecordStatus({ value }: { value: string }) {
  const lower = value.toLowerCase();
  const tone = lower.includes('not_') || lower.includes('pending') || lower.includes('restricted') || lower.includes('proposed')
    ? 'border-amber-200 bg-amber-50 text-amber-900'
    : lower.includes('approved') || lower.includes('pass')
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : 'border-slate-200 bg-slate-100 text-slate-700';
  return <span className={'inline-flex rounded-full border px-2 py-1 font-mono text-[8px] ' + tone} dir="ltr">{value}</span>;
}

function Metric({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[9px] font-bold text-slate-500">{label}</span>
        <Icon size={15} className="text-teal-700" />
      </div>
      <div className="mt-2 font-mono text-2xl font-bold text-slate-900" dir="ltr">{value}</div>
      <div className="mt-1 text-[9px] text-slate-500">{detail}</div>
    </div>
  );
}

function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div className="relative">
      <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-9 pl-3 text-[11px] outline-none transition focus:border-teal-400" />
    </div>
  );
}

function SystemDecompositionTab() {
  const [selectedPartition, setSelectedPartition] = useState(KAFIL_SYSTEM_DECOMPOSITION.partitions[0].partitionId);
  const [selectedSystemId, setSelectedSystemId] = useState(KAFIL_SYSTEM_DECOMPOSITION.systems[0].systemId);
  const [query, setQuery] = useState('');
  const partitions = KAFIL_SYSTEM_DECOMPOSITION.partitions;
  const currentPartition = partitions.find((partition) => partition.partitionId === selectedPartition) ?? partitions[0];
  const systems = KAFIL_SYSTEM_DECOMPOSITION.systems.filter((system) => currentPartition.systemIds.includes(system.systemId));
  const filteredSystems = systems.filter((system) => {
    const q = query.trim().toLowerCase();
    return !q || [system.systemId, system.name, system.mission, system.partition, ...system.primaryFunctionalAlignment].some((value) => value.toLowerCase().includes(q));
  });
  const selectedSystem = KAFIL_SYSTEM_DECOMPOSITION.systems.find((system) => system.systemId === selectedSystemId) ?? systems[0];
  const systemModules = selectedSystem ? getSystemModules(selectedSystem.systemId) : [];
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        {partitions.map((partition) => {
          const tone = PARTITION_TONES[partition.systemIds[0]?.includes('SYS-PLT') ? 'PLATFORM_FOUNDATION_SUBSYSTEM' : partition.systemIds[0]?.includes('SYS-EDG') ? 'FEDERATED_EDGE_SUBSYSTEM' : partition.systemIds[0]?.includes('SYS-DOM') ? 'DOMAIN_CAPABILITY_SUBSYSTEM' : 'DOMAIN_CAPABILITY_SUBSYSTEM'];
          const active = selectedPartition === partition.partitionId;
          return (
            <button key={partition.partitionId} onClick={() => { setSelectedPartition(partition.partitionId); setSelectedSystemId(partition.systemIds[0]); setQuery(''); }} className={'rounded-xl border p-4 text-right transition ' + (active ? tone.border + ' ' + tone.bg + ' ring-2 ring-teal-500/20' : 'border-slate-200 bg-white hover:border-slate-300')}>
              <div className="flex items-start justify-between gap-2"><span className={'text-xs font-black ' + (active ? tone.text : 'text-slate-800')}>{partition.name}</span><span className="font-mono text-[9px] text-slate-400" dir="ltr">{partition.systemIds.length} SYSTEMS</span></div>
              <div className="mt-2 font-mono text-[8px] text-slate-500" dir="ltr">{partition.partitionId}</div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/80"><div className="h-full rounded-full bg-teal-600" style={{ width: (partition.systemIds.length / 7) * 100 + '%' }} /></div>
              <div className="mt-2 flex items-center justify-between"><RecordStatus value={partition.status} /><span className="text-[9px] text-slate-500">تجزیه پیشنهادی</span></div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 2xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-black">سیستم‌های این بخش</h3><span className="font-mono text-[9px] text-slate-400" dir="ltr">{filteredSystems.length} / {systems.length}</span></div>
          <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی شناسه، نام یا مأموریت..." />
          <div className="mt-3 space-y-2">
            {filteredSystems.map((system) => (
              <button key={system.systemId} onClick={() => setSelectedSystemId(system.systemId)} className={'w-full rounded-lg border p-3 text-right transition ' + (selectedSystemId === system.systemId ? 'border-teal-300 bg-teal-50' : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50')}>
                <div className="flex items-center justify-between gap-2"><span className="font-mono text-[9px] font-bold text-teal-800" dir="ltr">{system.systemId}</span><ChevronLeft size={13} className="text-slate-400" /></div>
                <div className="mt-1 text-xs font-black text-slate-800">{system.name}</div>
                <div className="mt-2 flex flex-wrap gap-1">{system.primaryFunctionalAlignment.map((layer) => <span key={layer} className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[8px] text-slate-600" dir="ltr">{layer}</span>)}</div>
              </button>
            ))}
            {filteredSystems.length === 0 && <div className="rounded-lg bg-slate-50 p-4 text-center text-[10px] text-slate-500">موردی با این عبارت پیدا نشد.</div>}
          </div>
        </div>

        {selectedSystem ? (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><div className="font-mono text-[9px] font-bold text-teal-800" dir="ltr">{selectedSystem.systemId}</div><h3 className="mt-1 text-base font-black text-slate-900">{selectedSystem.name}</h3></div>
              <RecordStatus value={selectedSystem.maturity} />
            </div>
            <p className="text-[10px] leading-6 text-slate-600">{selectedSystem.mission}</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">LOGICAL COMPONENTS</div><div className="mt-1 font-mono text-lg font-bold" dir="ltr">{selectedSystem.logicalComponentCount}</div></div>
              <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">LOGICAL INTERFACES</div><div className="mt-1 font-mono text-lg font-bold" dir="ltr">{selectedSystem.logicalInterfaceCount}</div></div>
            </div>
            <div>
              <div className="mb-2 text-[9px] font-black text-slate-700">مسئولیت‌های داخل محدوده</div>
              <div className="space-y-1">{selectedSystem.includedResponsibilities.map((item) => <div key={item} className="flex gap-2 text-[9px] leading-5 text-slate-600"><CheckCircle2 size={11} className="mt-0.5 shrink-0 text-teal-700" />{item}</div>)}</div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="mb-2 flex items-center gap-2 text-[9px] font-black text-amber-950"><ShieldAlert size={13} /> خروج صریح از محدوده</div>
              <div className="space-y-1">{selectedSystem.explicitExclusions.map((item) => <div key={item} className="text-[9px] leading-5 text-amber-950">• {item}</div>)}</div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between"><div className="text-[9px] font-black text-slate-700">ردیابی ماژول‌های تخصیص‌یافته</div><span className="font-mono text-[8px] text-slate-400" dir="ltr">{systemModules.length} MODULES</span></div>
              <div className="flex max-h-36 flex-wrap gap-1.5 overflow-auto">
                {systemModules.map(({ module, allocation }) => <span key={module.canonicalId} title={allocation.implementation_gate} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[8px] text-slate-700" dir="ltr">{module.sourceId}</span>)}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[8px] text-slate-500">
              <span>پذیرش: {KAFIL_SYSTEM_DECOMPOSITION.ownerAcceptanceStatus}</span>
              {selectedSystem.detailedDesignDocument && <span className="font-mono" dir="ltr">{selectedSystem.detailedDesignStatus}</span>}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-500">سیستمی برای نمایش انتخاب نشده است.</div>
        )}
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[9px] leading-6 text-amber-950">
        این ۱۵ مورد «نامزد سیستم منطقی» هستند؛ سند منبع وضعیت آن‌ها را پیشنهادی ثبت کرده و این نما به‌هیچ‌وجه مرز استقرار یا پذیرش نهایی را اعلام نمی‌کند.
      </div>
    </div>
  );
}

function SysMLPackagesTab() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('KAFIL_Core');
  const packages = KAFIL_SYSML_MANIFEST.packages;
  const filtered = packages.filter((entry) => {
    const q = query.trim().toLowerCase();
    return !q || [entry.package, entry.path, entry.purpose, ...entry.dependsOn].some((value) => value.toLowerCase().includes(q));
  });
  const active = packages.find((entry) => entry.package === selected) ?? filtered[0];
  const dependsOn = active?.dependsOn ?? [];
  const dependents = active ? getPackagesByDependency(active.package) : [];
  return (
    <div className="grid gap-4 2xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-black">SysML v2 package registry</h3><span className="font-mono text-[9px] text-slate-400" dir="ltr">{filtered.length} / {packages.length}</span></div>
        <SearchBox value={query} onChange={setQuery} placeholder="نام بسته، مسیر یا وابستگی..." />
        <div className="mt-3 max-h-[720px] space-y-1.5 overflow-auto pr-1">
          {filtered.map((entry, index) => <button key={entry.package} onClick={() => setSelected(entry.package)} className={'w-full rounded-lg border px-3 py-2.5 text-right transition ' + (active?.package === entry.package ? 'border-teal-300 bg-teal-50' : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50')}>
            <div className="flex items-center justify-between gap-2"><span className="font-mono text-[9px] font-bold text-slate-800" dir="ltr">{entry.package}</span><span className="font-mono text-[8px] text-slate-400" dir="ltr">{String(index + 1).padStart(2, '0')}</span></div>
            <div className="mt-1 truncate font-mono text-[8px] text-slate-500" dir="ltr">{entry.path}</div>
          </button>)}
          {filtered.length === 0 && <div className="p-4 text-center text-[10px] text-slate-500">بسته‌ای پیدا نشد.</div>}
        </div>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><span className="inline-flex items-center gap-2 text-[9px] font-bold text-teal-800"><FileCode2 size={13} /> SYSML V2 TEXTUAL MODEL</span><RecordStatus value={KAFIL_SYSML_MANIFEST.parserValidationStatus} /></div>
          {active ? <>
            <h3 className="text-lg font-black text-slate-900" dir="ltr">{active.package}</h3>
            <p className="mt-3 text-[11px] leading-7 text-slate-600">{active.purpose}</p>
            <div className="mt-4 rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">PINNED SOURCE FILE</div><div className="mt-1 break-all font-mono text-[9px] text-slate-800" dir="ltr">{active.path}</div><a href={'https://github.com/' + KAFIL_REFERENCE_BASELINE.repositories.architecture.owner + '/' + KAFIL_REFERENCE_BASELINE.repositories.architecture.name + '/blob/' + KAFIL_REFERENCE_BASELINE.repositories.architecture.commitSha + '/' + active.path} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-teal-800 hover:underline">بازکردن متن منبع در commit مبنا <ExternalLink size={10} /></a></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div><div className="mb-2 text-[9px] font-black text-slate-700">DEPENDENCIES</div>{dependsOn.length ? <div className="flex flex-wrap gap-1.5">{dependsOn.map((dependency) => <span key={dependency} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[8px] text-slate-700" dir="ltr">{dependency}</span>)}</div> : <div className="text-[9px] text-slate-500">وابستگی بسته‌ای ثبت نشده است.</div>}</div>
              <div><div className="mb-2 text-[9px] font-black text-slate-700">USED BY</div>{dependents.length ? <div className="flex flex-wrap gap-1.5">{dependents.map((entry) => <button key={entry.package} onClick={() => setSelected(entry.package)} className="rounded-md border border-teal-200 bg-teal-50 px-2 py-1 font-mono text-[8px] text-teal-900" dir="ltr">{entry.package}</button>)}</div> : <div className="text-[9px] text-slate-500">وابسته ثبت‌شده‌ای ندارد.</div>}</div>
            </div>
          </> : <div className="text-[10px] text-slate-500">بسته‌ای انتخاب نشده است.</div>}
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-[10px] font-black text-amber-950"><AlertTriangle size={14} /> وضعیت اعتبارسنجی مدل</div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <div><div className="text-[8px] text-amber-800">PARSER</div><div className="mt-1 font-mono text-[9px] text-amber-950" dir="ltr">{KAFIL_SYSML_MANIFEST.parserValidationStatus}</div></div>
            <div><div className="text-[8px] text-amber-800">SEMANTIC REVIEW</div><div className="mt-1 font-mono text-[9px] text-amber-950" dir="ltr">{KAFIL_SYSML_MANIFEST.semanticValidationStatus}</div></div>
          </div>
          <p className="mt-2 text-[9px] leading-6 text-amber-950">وجود بسته در Manifest به‌معنی Parser PASS، سازگاری معنایی یا پذیرش معماری نیست. وابستگی به کتابخانه استاندارد و هر ارجاع حل‌نشده باید جداگانه ثبت شود.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-2 text-[9px] font-black text-slate-700">EXTERNAL LIBRARY REFERENCES</div>
          <div className="space-y-1.5">{['KAFIL_Verification_Architecture', 'KAFIL_Edge_Verification_Architecture'].map((packageName) => <div key={packageName} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 p-2"><span className="font-mono text-[8px] text-slate-700" dir="ltr">{packageName}</span><span className="font-mono text-[8px] text-amber-800">VerificationCases library</span></div>)}</div>
        </div>
      </div>
    </div>
  );
}

function ModuleTraceTab() {
  const [query, setQuery] = useState('');
  const [gate, setGate] = useState('ALL');
  const rows = KAFIL_MODULE_SYSTEM_ALLOCATIONS.filter((record) => {
    const q = query.trim().toLowerCase();
    const system = getSystemForModule(record.canonical_module_id);
    const fields = [record.canonical_module_id, record.source_module_id, record.source_layer, record.primary_system_candidate_id, record.candidate_service_id, record.implementation_gate, record.internal_design_status, system?.name ?? ''];
    return (!q || fields.some((value) => value.toLowerCase().includes(q))) && (gate === 'ALL' || record.implementation_gate === gate);
  });
  const gateOptions = ['ALL', ...Array.from(new Set(KAFIL_MODULE_SYSTEM_ALLOCATIONS.map((record) => record.implementation_gate)))];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric icon={Layers3} label="Canonical allocations" value="69" detail="یک ردیف برای هر ماژول منبع" />
        <Metric icon={ShieldAlert} label="Restricted redesign" value="20" detail="فاقد مجوز پیاده‌سازی" />
        <Metric icon={ShieldCheck} label="Allowed with guards" value="23" detail="کنترل‌های طراحی الزامی" />
        <Metric icon={AlertTriangle} label="Explicitly excluded" value="1" detail="خارج از پیاده‌سازی عملیاتی" />
      </div>
      <div className="flex flex-wrap gap-2">
        <div className="min-w-[220px] flex-1"><SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی شناسه، سیستم، سرویس یا وضعیت..." /></div>
        <select value={gate} onChange={(event) => setGate(event.target.value)} className="min-w-[190px] rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[10px] outline-none focus:border-teal-400">
          {gateOptions.map((option) => <option key={option} value={option}>{option === 'ALL' ? 'همه مرزهای پیاده‌سازی' : option}</option>)}
        </select>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-3"><span className="text-[10px] font-black">Module-to-System Traceability</span><span className="font-mono text-[9px] text-slate-500" dir="ltr">{rows.length} / 69</span></div>
        <div className="max-h-[680px] overflow-auto">
          <table className="w-full min-w-[1050px] border-collapse text-right">
            <thead className="sticky top-0 z-10 bg-slate-100 text-[8px] text-slate-600"><tr><th className="p-2">شناسه Canonical</th><th className="p-2">منبع</th><th className="p-2">لایه</th><th className="p-2">سیستم پیشنهادی</th><th className="p-2">سرویس نامزد</th><th className="p-2">گیت طراحی</th><th className="p-2">طراحی داخلی</th></tr></thead>
            <tbody>{rows.map((record) => {
              const system = getSystemForModule(record.canonical_module_id);
              return <tr key={record.canonical_module_id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                <td className="p-2 font-mono text-[8px] font-bold text-slate-800" dir="ltr">{record.canonical_module_id}</td>
                <td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.source_module_id}</td>
                <td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.source_layer}</td>
                <td className="p-2"><div className="text-[9px] font-bold text-slate-700">{system?.name ?? record.primary_system_candidate_id}</div><div className="font-mono text-[7px] text-slate-400" dir="ltr">{record.primary_system_candidate_id}</div></td>
                <td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.candidate_service_id}</td>
                <td className="p-2"><RecordStatus value={record.implementation_gate} /></td>
                <td className="p-2"><RecordStatus value={record.internal_design_status} /></td>
              </tr>;
            })}</tbody>
          </table>
          {rows.length === 0 && <div className="p-8 text-center text-[10px] text-slate-500">نتیجه‌ای پیدا نشد.</div>}
        </div>
      </div>
    </div>
  );
}

function InterfaceRegistryTab() {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(KAFIL_SYSTEM_INTERFACES[0]?.interface_id ?? '');
  const records = KAFIL_SYSTEM_INTERFACES;
  const classes = ['ALL', ...Array.from(new Set(records.map((record) => record.interface_class)))];
  const filtered = records.filter((record) => {
    const q = query.trim().toLowerCase();
    const fields = [
      record.interface_id,
      record.producer_scope,
      record.consumer_scope,
      record.direction,
      record.interface_class,
      record.information_exchange,
      record.identity_authority,
      record.authorization_and_purpose,
      record.schema_or_contract,
      record.protocol_or_transport,
      record.error_and_recovery,
      record.status,
    ];
    return (!q || fields.some((value) => value.toLowerCase().includes(q)))
      && (classFilter === 'ALL' || record.interface_class === classFilter);
  });
  const selected = records.find((record) => record.interface_id === selectedId) ?? filtered[0];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Metric icon={ArrowLeftRight} label="Logical interfaces" value={String(records.length)} detail="رجیستری سطح سیستم" />
        <Metric icon={Network} label="Interface classes" value={String(classes.length - 1)} detail="کلاس‌های تبادل ثبت‌شده" />
        <Metric icon={ShieldAlert} label="Not designed" value={String(records.filter((record) => record.status === 'LOGICAL_ONLY_NOT_DESIGNED').length)} detail="قرارداد/پروتکل اجرایی انتخاب نشده" />
        <Metric icon={CircleHelp} label="Protocol decisions" value={String(records.filter((record) => record.protocol_or_transport === 'NOT_SELECTED').length)} detail="نیازمند طراحی و کنترل رابط" />
      </div>
      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <div className="min-w-[220px] flex-1"><SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی سیستم تولیدکننده، مصرف‌کننده، کلاس یا قرارداد..." /></div>
        <select value={classFilter} onChange={(event) => setClassFilter(event.target.value)} className="max-w-[260px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[9px]">
          {classes.map((value) => <option key={value} value={value}>{value === 'ALL' ? 'همه کلاس‌های رابط' : value}</option>)}
        </select>
      </div>
      <details open className="rounded-xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer text-[10px] font-black text-slate-800">نمای جریان ۱۵ رابط منطقی — Producer → Consumer</summary>
        <div className="mt-3 space-y-2">
          {filtered.map((record) => (
            <button key={record.interface_id} onClick={() => setSelectedId(record.interface_id)} className={'grid w-full grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] items-center gap-2 rounded-xl border p-2 text-right transition ' + (selectedId === record.interface_id ? 'border-teal-300 bg-teal-50' : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50')}>
              <span className="min-w-0 rounded-lg bg-slate-50 p-2">
                <span className="block text-[7px] font-bold tracking-wide text-slate-400" dir="ltr">PRODUCER</span>
                <span className="mt-1 block break-words text-[9px] font-bold leading-5 text-slate-700">{record.producer_scope}</span>
              </span>
              <span className="flex flex-col items-center gap-1 text-teal-700"><ArrowLeftRight size={15} /><span className="font-mono text-[6px]" dir="ltr">{record.interface_id.replace('KAFIL-IF-', '')}</span></span>
              <span className="min-w-0 rounded-lg bg-slate-50 p-2">
                <span className="block text-[7px] font-bold tracking-wide text-slate-400" dir="ltr">CONSUMER</span>
                <span className="mt-1 block break-words text-[9px] font-bold leading-5 text-slate-700">{record.consumer_scope}</span>
              </span>
              <span className="col-span-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
                <span className="font-mono text-[8px] text-slate-500" dir="ltr">{record.direction} · {record.interface_class}</span>
                <RecordStatus value={record.status} />
              </span>
            </button>
          ))}
          {filtered.length === 0 && <div className="p-4 text-center text-[9px] text-slate-500">هیچ رابطی برای نمایش وجود ندارد.</div>}
        </div>
      </details>
      <div className="grid gap-3 2xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-3"><span className="text-[10px] font-black">System Interface Control Register</span><span className="font-mono text-[9px] text-slate-500" dir="ltr">{filtered.length} / {records.length}</span></div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[900px] border-collapse text-right">
              <thead className="sticky top-0 z-10 bg-slate-100 text-[8px] text-slate-600"><tr><th className="p-2">Interface ID</th><th className="p-2">Producer scope</th><th className="p-2">Consumer scope</th><th className="p-2">Direction</th><th className="p-2">Class</th><th className="p-2">Status</th></tr></thead>
              <tbody>{filtered.map((record) => <tr key={record.interface_id} onClick={() => setSelectedId(record.interface_id)} className={'cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50 ' + (selectedId === record.interface_id ? 'bg-teal-50/70' : '')}>
                <td className="p-2 font-mono text-[8px] font-bold text-teal-800" dir="ltr">{record.interface_id}</td>
                <td className="max-w-[250px] p-2 text-[8px] leading-5 text-slate-700">{record.producer_scope}</td>
                <td className="max-w-[250px] p-2 text-[8px] leading-5 text-slate-700">{record.consumer_scope}</td>
                <td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.direction}</td>
                <td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.interface_class}</td>
                <td className="p-2"><RecordStatus value={record.status} /></td>
              </tr>)}</tbody>
            </table>
            {filtered.length === 0 && <div className="p-8 text-center text-[10px] text-slate-500">رابطی با این فیلتر پیدا نشد.</div>}
          </div>
        </div>
        {selected ? (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2"><div><div className="font-mono text-[9px] font-bold text-teal-800" dir="ltr">{selected.interface_id}</div><h3 className="mt-1 text-sm font-black text-slate-900">{selected.interface_class}</h3></div><RecordStatus value={selected.status} /></div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">PRODUCER</div><p className="mt-1 text-[9px] leading-5 text-slate-700">{selected.producer_scope}</p></div>
              <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">CONSUMER</div><p className="mt-1 text-[9px] leading-5 text-slate-700">{selected.consumer_scope}</p></div>
            </div>
            <div><div className="text-[8px] font-bold text-slate-500">INFORMATION EXCHANGE</div><p className="mt-1 text-[9px] leading-6 text-slate-700">{selected.information_exchange}</p></div>
            <div><div className="text-[8px] font-bold text-slate-500">IDENTITY AUTHORITY</div><p className="mt-1 text-[9px] leading-6 text-slate-700">{selected.identity_authority}</p></div>
            <div className="rounded-lg border border-cyan-100 bg-cyan-50 p-3"><div className="text-[8px] font-bold text-cyan-900">AUTHORIZATION AND PURPOSE</div><p className="mt-1 text-[9px] leading-6 text-cyan-950">{selected.authorization_and_purpose}</p></div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-100 p-3"><div className="text-[8px] text-slate-500">SCHEMA / CONTRACT</div><p className="mt-1 text-[9px] leading-5 text-slate-700">{selected.schema_or_contract}</p></div>
              <div className="rounded-lg border border-slate-100 p-3"><div className="text-[8px] text-slate-500">PROTOCOL / TRANSPORT</div><p className="mt-1 font-mono text-[8px] leading-5 text-slate-700" dir="ltr">{selected.protocol_or_transport}</p></div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3"><div className="text-[8px] font-bold text-amber-900">ERROR AND RECOVERY</div><p className="mt-1 text-[9px] leading-6 text-amber-950">{selected.error_and_recovery}</p></div>
            <div className="text-[8px] text-slate-500">جهت رابط و نوع تبادل: <span className="font-mono text-slate-700" dir="ltr">{selected.direction}</span></div>
          </div>
        ) : <div className="rounded-xl border border-dashed border-slate-200 bg-white p-6 text-[10px] text-slate-500">رابطی انتخاب نشده است.</div>}
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[9px] leading-6 text-amber-950">
        این رجیستری قرارداد سطح منطقی است. پروتکل، Schema، مسیر احراز هویت و semantics خطا که به‌صورت TBD یا NOT_SELECTED آمده‌اند، هنوز طراحی/تأیید اجرایی نشده‌اند؛ هیچ endpoint یا اتصال زنده از این رکوردها استنتاج نمی‌شود.
      </div>
    </div>
  );
}

function ServiceCatalogTab() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('KAFIL-SVC-COL-01');
  const services = KAFIL_CANDIDATE_SERVICE_CATALOG.services;
  const filtered = services.filter((service) => {
    const q = query.trim().toLowerCase();
    return !q || [service.candidateServiceId, service.name, service.responsibility, service.implementationGate, service.proposedBoundedContext].some((value) => value.toLowerCase().includes(q));
  });
  const current = services.find((service) => service.candidateServiceId === selected) ?? filtered[0];
  const profile = current ? KAFIL_SERVICE_OPERATING_PROFILES.services.find((entry) => entry.serviceId === current.candidateServiceId) : undefined;
  const dependency = current ? KAFIL_SERVICE_DEPENDENCIES.find((entry) => entry.service_id === current.candidateServiceId) : undefined;
  return (
    <div className="grid gap-4 2xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-black">کاتالوگ سرویس‌های نامزد</h3><span className="font-mono text-[9px] text-slate-400" dir="ltr">{filtered.length} / {services.length}</span></div>
        <SearchBox value={query} onChange={setQuery} placeholder="شناسه، نام، bounded context یا gate..." />
        <div className="mt-3 max-h-[720px] space-y-1.5 overflow-auto">
          {filtered.map((service) => <button key={service.candidateServiceId} onClick={() => setSelected(service.candidateServiceId)} className={'w-full rounded-lg border p-3 text-right ' + (selected === service.candidateServiceId ? 'border-teal-300 bg-teal-50' : 'border-slate-100 hover:border-slate-300')}>
            <div className="flex items-center justify-between gap-2"><span className="font-mono text-[8px] font-bold text-teal-800" dir="ltr">{service.candidateServiceId}</span><RecordStatus value={service.status} /></div>
            <div className="mt-1 text-[10px] font-black text-slate-800">{service.name}</div>
            <div className="mt-1 font-mono text-[8px] text-slate-500" dir="ltr">{service.proposedBoundedContext} · {service.primaryFunctionalLayer}</div>
          </button>)}
        </div>
      </div>
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        {current ? <>
          <div><div className="font-mono text-[9px] font-bold text-teal-800" dir="ltr">{current.candidateServiceId}</div><h3 className="mt-1 text-base font-black">{current.name}</h3><div className="mt-2 flex flex-wrap gap-1.5"><RecordStatus value={current.implementationGate} /><RecordStatus value={current.boundaryDisposition} /></div></div>
          <p className="text-[10px] leading-6 text-slate-600">{current.responsibility}</p>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3"><div className="text-[9px] font-black text-amber-950">مرز منبع و وضعیت استفاده</div><p className="mt-1 text-[9px] leading-6 text-amber-950">{current.implementationBoundary}</p></div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">SOURCE MODULES</div><div className="mt-1 font-mono text-[9px] text-slate-800" dir="ltr">{current.sourceModuleIds.join(' · ') || 'NONE'}</div></div>
            <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">RUNTIME PROFILE</div><div className="mt-1 text-[9px] leading-5 text-slate-700">{profile?.runtimeProfile ?? current.deploymentProfile}</div></div>
          </div>
          <div>
            <div className="mb-2 text-[9px] font-black text-slate-700">Dependencies and ownership</div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-100 p-3"><div className="text-[8px] text-slate-500">DEPENDENCIES</div><div className="mt-1 font-mono text-[8px] text-slate-700" dir="ltr">{(profile?.candidateDependencies ?? dependency?.candidate_dependencies?.split(';') ?? []).join(' · ') || 'NONE DECLARED'}</div></div>
              <div className="rounded-lg border border-slate-100 p-3"><div className="text-[8px] text-slate-500">OWNER APPOINTMENT</div><div className="mt-1 text-[9px] text-slate-700">{profile?.ownerAppointmentStatus ?? 'TBD'}</div></div>
            </div>
          </div>
        </> : <div className="text-[10px] text-slate-500">سرویسی انتخاب نشده است.</div>}
      </div>
    </div>
  );
}

function RequirementTraceTab() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(KAFIL_REQUIREMENT_DIGITAL_THREAD[0]?.requirement_id ?? '');
  const records = KAFIL_REQUIREMENT_DIGITAL_THREAD;
  const types = ['ALL', ...Array.from(new Set(records.map((record) => record.requirement_type)))];
  const statuses = ['ALL', ...Array.from(new Set(records.map((record) => record.status)))];
  const filtered = records.filter((record) => {
    const q = query.trim().toLowerCase();
    const searchable = [
      record.requirement_id,
      record.requirement_type,
      record.provenance,
      record.parent_requirement_ids,
      record.architecture_allocation,
      record.verification_case,
      record.verification_method,
      record.verification_evidence,
      record.status,
    ];
    return (!q || searchable.some((value) => value.toLowerCase().includes(q)))
      && (typeFilter === 'ALL' || record.requirement_type === typeFilter)
      && (statusFilter === 'ALL' || record.status === statusFilter);
  });
  const selected = records.find((record) => record.requirement_id === selectedId) ?? filtered[0];
  const typeCounts = records.reduce<Record<string, number>>((counts, record) => {
    counts[record.requirement_type] = (counts[record.requirement_type] ?? 0) + 1;
    return counts;
  }, {});
  const unverifiedCount = records.filter((record) => record.status !== 'VERIFIED').length;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Metric icon={ShieldCheck} label="Requirement records" value={String(records.length)} detail="از digital thread مرجع" />
        <Metric icon={Layers3} label="Requirement classes" value={String(types.length - 1)} detail="انواع ثبت‌شده در منبع" />
        <Metric icon={Workflow} label="Verification cases" value={String(new Set(records.map((record) => record.verification_case).filter(Boolean)).size)} detail="ارجاع به پرونده‌های راستی‌آزمایی" />
        <Metric icon={AlertTriangle} label="Not verified" value={String(unverifiedCount)} detail="وضعیت شواهد هنوز PASS نیست" />
      </div>
      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <div className="min-w-[220px] flex-1"><SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی شناسه، تخصیص، روش آزمون یا متن شواهد..." /></div>
        <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[9px]">
          {types.map((value) => <option key={value} value={value}>{value === 'ALL' ? 'همه انواع' : value}</option>)}
        </select>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="max-w-[240px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[9px]">
          {statuses.map((value) => <option key={value} value={value}>{value === 'ALL' ? 'همه وضعیت‌ها' : value}</option>)}
        </select>
      </div>
      <div className="grid gap-3 2xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-3"><span className="text-[10px] font-black">Requirement Digital Thread</span><span className="font-mono text-[9px] text-slate-500" dir="ltr">{filtered.length} / {records.length}</span></div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[900px] border-collapse text-right">
              <thead className="sticky top-0 z-10 bg-slate-100 text-[8px] text-slate-600"><tr><th className="p-2">Requirement</th><th className="p-2">Type / provenance</th><th className="p-2">Architecture allocation</th><th className="p-2">Verification case</th><th className="p-2">Status</th></tr></thead>
              <tbody>{filtered.map((record) => <tr key={record.requirement_id} className={'cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50 ' + (selectedId === record.requirement_id ? 'bg-teal-50/70' : '')} onClick={() => setSelectedId(record.requirement_id)}>
                <td className="p-2 font-mono text-[8px] font-bold text-teal-800" dir="ltr">{record.requirement_id}</td>
                <td className="p-2"><div className="text-[8px] font-bold text-slate-700">{record.requirement_type}</div><div className="mt-1 text-[7px] text-slate-400">{record.provenance}</div></td>
                <td className="p-2 text-[8px] text-slate-700">{record.architecture_allocation}</td>
                <td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.verification_case}</td>
                <td className="p-2"><RecordStatus value={record.status} /></td>
              </tr>)}</tbody>
            </table>
            {filtered.length === 0 && <div className="p-8 text-center text-[10px] text-slate-500">نیازمندی مطابق جست‌وجو پیدا نشد.</div>}
          </div>
        </div>
        <div className="space-y-3">
          {selected ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-2"><span className="font-mono text-[9px] font-bold text-teal-800" dir="ltr">{selected.requirement_id}</span><RecordStatus value={selected.status} /></div>
              <h3 className="mt-2 text-sm font-black text-slate-900">{selected.requirement_type} requirement</h3>
              <div className="mt-3 rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">PROVENANCE</div><div className="mt-1 text-[9px] text-slate-700">{selected.provenance}</div></div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">PARENT REQUIREMENTS</div><div className="mt-1 break-all font-mono text-[8px] text-slate-700" dir="ltr">{selected.parent_requirement_ids || 'NONE'}</div></div>
                <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">ARCHITECTURE ALLOCATION</div><div className="mt-1 text-[9px] text-slate-700">{selected.architecture_allocation}</div></div>
              </div>
              <div className="mt-2 rounded-lg border border-cyan-100 bg-cyan-50 p-3"><div className="text-[8px] font-bold text-cyan-900">VERIFICATION METHOD</div><div className="mt-1 text-[9px] text-cyan-950">{selected.verification_method || 'NOT ASSIGNED'}</div><div className="mt-2 text-[8px] font-bold text-cyan-900">VERIFICATION CASE</div><div className="mt-1 font-mono text-[8px] text-cyan-950" dir="ltr">{selected.verification_case || 'NOT ASSIGNED'}</div></div>
              <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3"><div className="text-[8px] font-bold text-amber-900">EXPECTED EVIDENCE</div><p className="mt-1 text-[9px] leading-6 text-amber-950">{selected.verification_evidence}</p></div>
            </div>
          ) : <div className="rounded-xl border border-dashed border-slate-200 bg-white p-6 text-[10px] text-slate-500">نیازمندی انتخاب نشده است.</div>}
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[9px] leading-6 text-amber-950">
            ثبت نیازمندی و Verification Case به‌معنی اجرای آزمون یا تأیید نیازمندی نیست. وضعیت هر ردیف از مخزن مرجع حفظ شده و تا ثبت شواهد معتبر، VERIFIED فرض نمی‌شود.
          </div>
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3 text-[8px] leading-5 text-slate-500">
        نوع‌های منبع: {Object.entries(typeCounts).map(([type, count]) => type + ': ' + count).join(' · ')}
      </div>
    </div>
  );
}

function DiagramMapTab() {
  const [query, setQuery] = useState('');
  const records = KAFIL_DIAGRAM_SYSML_CANDIDATE_MAP.filter((record) => {
    const q = query.trim().toLowerCase();
    return !q || [record.diagram_id, record.file_name, record.proposed_view_class, record.proposed_sysml_packages, record.mapping_confidence].some((value) => value.toLowerCase().includes(q));
  });
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-3">
        <Metric icon={Network} label="Candidate view mappings" value="72" detail="یک ردیف برای هر نمای Mermaid" />
        <Metric icon={CircleHelp} label="Model conformance" value="0" detail="هنوز تأیید عنصربه‌عنصر نشده" />
        <Metric icon={ShieldAlert} label="Visual review" value="Open" detail="همه نماها نیازمند بازبینی" />
      </div>
      <div className="flex items-center justify-between gap-2"><div className="min-w-[220px] flex-1"><SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی شناسه، نوع نما یا بسته SysML..." /></div><span className="font-mono text-[9px] text-slate-500" dir="ltr">{records.length} / 72</span></div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="max-h-[700px] overflow-auto">
          <table className="w-full min-w-[1050px] border-collapse text-right">
            <thead className="sticky top-0 bg-slate-100 text-[8px] text-slate-600"><tr><th className="p-2">Diagram ID</th><th className="p-2">View class</th><th className="p-2">Candidate SysML packages</th><th className="p-2">Confidence</th><th className="p-2">Trace status</th><th className="p-2">Review</th></tr></thead>
            <tbody>{records.map((record) => <tr key={record.diagram_id} className="border-b border-slate-100 last:border-0"><td className="p-2"><div className="font-mono text-[8px] font-bold text-slate-800" dir="ltr">{record.diagram_id}</div><div className="mt-1 font-mono text-[7px] text-slate-400" dir="ltr">{record.file_name}</div></td><td className="p-2 font-mono text-[8px] text-slate-600" dir="ltr">{record.proposed_view_class}</td><td className="max-w-[360px] p-2 font-mono text-[8px] leading-5 text-slate-700" dir="ltr">{record.proposed_sysml_packages}</td><td className="p-2"><RecordStatus value={record.mapping_confidence} /></td><td className="p-2"><RecordStatus value={record.trace_status} /></td><td className="p-2"><RecordStatus value={record.visual_review_status} /></td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[9px] leading-6 text-amber-950">این فایل نگاشت کاندیدا است، نه سند اثبات انطباق. هر گره، یال، گارد و برچسب باید به شناسه واقعی مدل متصل و توسط بازبین تأیید شود.</div>
    </div>
  );
}

function ServiceDependencyTopologyTab() {
  const [selectedId, setSelectedId] = useState('KAFIL-SVC-FUS-05');
  const [gate, setGate] = useState('ALL');
  const [showAllEdges, setShowAllEdges] = useState(true);
  const services = KAFIL_SERVICE_DEPENDENCIES;
  const layerOrder = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'];
  const layerNames: Record<string, string> = {
    L1: 'گردآوری', L2: 'همجوشی', L3: 'دانش', L4: 'تصمیم', L5: 'طرح‌ریزی', L6: 'شبیه‌سازی', L7: 'حاکمیت و هماهنگی',
  };
  const xByLayer: Record<string, number> = {L1:70,L2:225,L3:380,L4:535,L5:690,L6:845,L7:1000};
  const filtered = services.filter((service) => gate === 'ALL' || service.implementation_gate === gate);
  const yById = new Map<string, number>();
  const xById = new Map<string, number>();
  const layerBuckets = new Map<string, Array<Record<string, string>>>();
  for (const layer of layerOrder) {
    const inLayer = services.filter((service) => service.layer === layer);
    layerBuckets.set(layer, inLayer);
    inLayer.forEach((service, index) => {
      yById.set(service.service_id, 88 + index * 67);
      xById.set(service.service_id, xByLayer[layer]);
    });
  }
  const knownIds = new Set(services.map((service) => service.service_id));
  const edges = services.flatMap((service) => {
    const dependencies = (service.candidate_dependencies || '').split(';').map((value) => value.trim()).filter(Boolean);
    return dependencies.map((targetId) => ({
      from: service.service_id,
      to: targetId,
      resolved: knownIds.has(targetId),
    }));
  });
  const resolvedEdges = edges.filter((edge) => edge.resolved);
  const unresolvedEdges = edges.filter((edge) => !edge.resolved);
  const selected = services.find((service) => service.service_id === selectedId);
  const visibleIds = new Set(filtered.map((service) => service.service_id));
  const gateOptions = ['ALL', ...Array.from(new Set(services.map((service) => service.implementation_gate)))];
  const maxPerLayer = Math.max(1, ...Array.from(layerBuckets.values()).map((bucket) => bucket.length));
  const svgHeight = 140 + maxPerLayer * 67;
  const drawEdges = showAllEdges ? resolvedEdges : resolvedEdges.filter((edge) => edge.from === selectedId || edge.to === selectedId);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Metric icon={Workflow} label="Candidate services" value="38" detail="از ماتریس عملیاتی منبع" />
        <Metric icon={Network} label="Resolved dependencies" value={String(resolvedEdges.length)} detail="هر دو endpoint در رجیستری" />
        <Metric icon={CircleHelp} label="Unresolved references" value={String(unresolvedEdges.length)} detail="مانند ارجاع به F0؛ نیازمند crosswalk" />
        <Metric icon={ShieldAlert} label="Owner appointments" value={String(services.filter((service) => service.owner_status !== 'APPOINTED').length)} detail="وضعیت منبع تا زمان انتصاب" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[9px] font-bold text-slate-600">فیلتر گیت</span>
          <select value={gate} onChange={(event) => setGate(event.target.value)} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-[9px]">
            {gateOptions.map((option) => <option key={option} value={option}>{option === 'ALL' ? 'همه سرویس‌ها' : option}</option>)}
          </select>
          <label className="flex items-center gap-2 text-[9px] text-slate-600"><input type="checkbox" checked={showAllEdges} onChange={(event) => setShowAllEdges(event.target.checked)} className="accent-teal-700" /> نمایش همه یال‌ها</label>
        </div>
        <div className="text-[8px] text-slate-500">جهت یال: سرویس مصرف‌کننده به سمت وابستگی ثبت‌شده</div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#101923] p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-2 text-[9px] text-slate-300">
          <span className="font-mono font-bold text-teal-300" dir="ltr">SERVICE DEPENDENCY TOPOLOGY / CANDIDATE MODEL</span>
          <span>گره‌ها به تفکیک لایه کارکردی؛ خطوط فقط روابط صریح CSV هستند.</span>
        </div>
        <svg viewBox={'0 0 1160 ' + svgHeight} className="min-w-[980px] w-full" role="img" aria-label="توپولوژی وابستگی سرویس‌های نامزد کفیل">
          <defs>
            <marker id="kasw-dependency-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6" fill="none" stroke="#86c7bf" strokeWidth="1.2" />
            </marker>
          </defs>
          {layerOrder.map((layer) => (
            <g key={layer}>
              <rect x={xByLayer[layer] - 18} y="18" width="136" height={svgHeight - 34} rx="10" fill="#182630" stroke="#344751" strokeDasharray="4 5" />
              <text x={xByLayer[layer] + 50} y="39" textAnchor="middle" fill="#c2d5d6" fontSize="10" fontWeight="700">{layer} · {layerNames[layer]}</text>
              <text x={xByLayer[layer] + 50} y="55" textAnchor="middle" fill="#6f8b92" fontSize="8">{layerBuckets.get(layer)?.length ?? 0} SERVICE RECORDS</text>
            </g>
          ))}
          {drawEdges.map((edge, index) => {
            const x1=(xById.get(edge.from) ?? 0)+58;
            const y1=(yById.get(edge.from) ?? 0)+19;
            const x2=(xById.get(edge.to) ?? 0)+58;
            const y2=(yById.get(edge.to) ?? 0)+19;
            if (!visibleIds.has(edge.from) && !visibleIds.has(edge.to)) return null;
            const control=(x1+x2)/2;
            return <path key={edge.from+'-'+edge.to+'-'+index} d={'M '+x1+' '+y1+' Q '+control+' '+y1+' '+x2+' '+y2} fill="none" stroke="#79b9b0" strokeWidth="1.2" opacity={edge.from===selectedId||edge.to===selectedId?0.95:0.34} markerEnd="url(#kasw-dependency-arrow)" />;
          })}
          {services.map((service) => {
            const x=xByLayer[service.layer];
            const y=yById.get(service.service_id) ?? 80;
            const active=selectedId===service.service_id;
            const visible=visibleIds.has(service.service_id);
            const color=service.implementation_gate==='ALLOWED_WITH_GUARDS'?'#277d75':service.implementation_gate==='RESTRICTED_REDESIGN'?'#8b654f':service.implementation_gate==='GUARDED_HUMAN_GOVERNED'?'#7763a8':service.implementation_gate==='GUARDED_HIGH_LEVEL'?'#50718b':'#586774';
            return (
              <g key={service.service_id} role="button" tabIndex={0} aria-label={service.name} onClick={() => setSelectedId(service.service_id)} onKeyDown={(event) => { if(event.key==='Enter'||event.key===' ')setSelectedId(service.service_id); }} opacity={visible?1:0.15} className="cursor-pointer">
                <rect x={x} y={y} width="116" height="42" rx="7" fill={active?'#214f51':'#1e303a'} stroke={active?'#8ce0d2':color} strokeWidth={active?2:1.2} />
                <rect x={x} y={y} width="4" height="42" rx="2" fill={color} />
                <text x={x+108} y={y+15} textAnchor="end" fill="#83d6c9" fontSize="7.5" fontWeight="700">{service.service_id.replace('KAFIL-SVC-','')}</text>
                <text x={x+108} y={y+29} textAnchor="end" fill="#e3ebed" fontSize="7.2">{service.name.length>22?service.name.slice(0,21)+'…':service.name}</text>
              </g>
            );
          })}
          <text x="1138" y={svgHeight-8} textAnchor="end" fill="#71868d" fontSize="8">PROPOSED SERVICE BOUNDARIES · NOT APPROVED DEPLOYMENT</text>
        </svg>
        <div className="mt-2 flex flex-wrap gap-3 border-t border-white/10 px-2 pt-3 text-[8px] text-slate-300">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-[#277d75]" /> مجاز با کنترل</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-[#8b654f]" /> بازطراحی محدودشده</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-[#7763a8]" /> حاکمیت انسانی</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-[#50718b]" /> تحلیل کلان با کنترل</span>
        </div>
      </div>
      {selected && (
        <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="font-mono text-[9px] font-bold text-teal-800" dir="ltr">{selected.service_id}</div>
            <h3 className="mt-1 text-sm font-black text-slate-900">{selected.name}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5"><RecordStatus value={selected.implementation_gate} /><RecordStatus value={selected.owner_status} /><RecordStatus value={selected.slo_status} /></div>
            <p className="mt-2 text-[9px] leading-5 text-slate-600">Bounded context: <span className="font-mono" dir="ltr">{selected.context}</span> · {selected.layer}</p>
            <p className="mt-2 text-[9px] leading-5 text-slate-600">Runtime profile: {selected.runtime_profile}</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">CANDIDATE DEPENDENCIES</div><div className="mt-1 break-all font-mono text-[8px] text-slate-700" dir="ltr">{selected.candidate_dependencies || 'NONE DECLARED'}</div></div>
            <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">EVENT CONSUMPTION</div><div className="mt-1 break-words text-[8px] text-slate-700">{selected.consumed_events || 'NONE DECLARED'}</div></div>
            <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">EVENT PRODUCTION</div><div className="mt-1 break-words text-[8px] text-slate-700">{selected.produced_events || 'NONE DECLARED'}</div></div>
            <div className="rounded-lg bg-slate-50 p-3"><div className="text-[8px] text-slate-500">AGGREGATE ROOTS</div><div className="mt-1 break-words text-[8px] text-slate-700">{selected.aggregate_roots || 'NONE DECLARED'}</div></div>
          </div>
        </div>
      )}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[9px] leading-6 text-amber-950">
        توپولوژی بر مبنای فیلد candidate_dependencies در رجیستری منبع رسم می‌شود. وابستگی به سرویس‌های خارج از کاتالوگ ۳۸‌تایی در آمار unresolved حفظ می‌شود و به گره ساختگی تبدیل نمی‌شود. تمام سرویس‌ها نامزد و وضعیت استقرار/مالکیت آن‌ها نیازمند پذیرش رسمی است.
      </div>
    </div>
  );
}

export function ModelRegistry() {
  const [activeTab, setActiveTab] = useState<RegistryTab>('systems');
  const [showSourceDetails, setShowSourceDetails] = useState(false);
  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-2xl bg-[#111a22] p-5 text-white sm:p-6">
        <div className="absolute -left-12 -top-16 h-44 w-44 rounded-full border border-teal-300/10" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-2 flex items-center gap-2 text-[9px] font-bold tracking-[0.2em] text-teal-300" dir="ltr"><Database size={13} /> MODEL REGISTRY / AUTHORITATIVE SNAPSHOT</div>
            <h2 className="text-xl font-black">دفتر مدل و ردیابی معماری</h2>
            <p className="mt-2 text-[10px] leading-6 text-slate-300">تجزیه سیستم‌ها، بسته‌های SysML v2، کاتالوگ سرویس‌ها، تخصیص ماژول‌ها و نگاشت دیاگرام‌ها از Snapshot نسخه‌بندی‌شده معماری وارد شده‌اند.</p>
          </div>
          <button onClick={() => setShowSourceDetails((value) => !value)} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[9px] font-bold text-slate-200 hover:bg-white/10"><GitBranch size={13} /> مشخصات منبع <ChevronDown size={12} className={showSourceDetails ? 'rotate-180' : ''} /></button>
        </div>
        {showSourceDetails && <div className="relative mt-4 grid gap-2 border-t border-white/10 pt-4 text-[8px] sm:grid-cols-2"><div><span className="text-slate-400">SysML manifest</span><div className="mt-1 font-mono text-teal-200" dir="ltr">{KAFIL_SYSML_MANIFEST.manifestId} / {KAFIL_SYSML_MANIFEST.version}</div></div><div><span className="text-slate-400">System decomposition</span><div className="mt-1 font-mono text-teal-200" dir="ltr">{KAFIL_SYSTEM_DECOMPOSITION.catalogueId} / {KAFIL_SYSTEM_DECOMPOSITION.version}</div></div><div><span className="text-slate-400">Service catalogue</span><div className="mt-1 font-mono text-teal-200" dir="ltr">{KAFIL_CANDIDATE_SERVICE_CATALOG.catalogId} / {KAFIL_CANDIDATE_SERVICE_CATALOG.version}</div></div><div><span className="text-slate-400">Snapshot status</span><div className="mt-1 font-mono text-amber-300" dir="ltr">{KAFIL_SYSML_MANIFEST.parserValidationStatus}</div></div></div>}
      </section>

      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        <Metric icon={Boxes} label="Logical systems" value="15" detail="۳ پارتیشن پیشنهادی" />
        <Metric icon={Code2} label="SysML packages" value="47" detail="از Manifest فعلی" />
        <Metric icon={Layers3} label="Module allocations" value="69" detail="ردیابی canonical" />
        <Metric icon={Workflow} label="Service candidates" value="38" detail="مرزها و وابستگی‌های پیشنهادی" />
      </div>

      <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1">
        {TABS.map((tab) => { const Icon = tab.icon; return <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-[9px] font-bold transition ' + (activeTab === tab.id ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800')}><Icon size={13} />{tab.label}</button>; })}
      </div>

      {activeTab === 'systems' && <SystemDecompositionTab />}
      {activeTab === 'sysml' && <SysMLPackagesTab />}
      {activeTab === 'modules' && <ModuleTraceTab />}
      {activeTab === 'interfaces' && <InterfaceRegistryTab />}
      {activeTab === 'services' && <ServiceCatalogTab />}
      {activeTab === 'dependencies' && <ServiceDependencyTopologyTab />}
      {activeTab === 'requirements' && <RequirementTraceTab />}
      {activeTab === 'views' && <DiagramMapTab />}
    </div>
  );
}
