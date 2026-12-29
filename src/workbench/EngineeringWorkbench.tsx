import React, { Suspense, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  ChevronLeft,
  CircleDot,
  Clock3,
  Code2,
  Database,
  ExternalLink,
  FileBarChart,
  GitBranch,
  GitCommitHorizontal,
  Gauge,
  Layers,
  LayoutDashboard,
  Network,
  Play,
  Presentation,
  Printer,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { ARCHITECTURE_LAYERS, type LayerSpec } from '../engine/architecture';
import { KAFIL_SOURCE_MODULES, getImplementationClassLabel, getImplementationClassTone, getSourceModulesForLayer, type SourceModule } from './referenceModel';
import { KafilVectorLogo } from '../components/brand/KafilVectorLogo';
import { ModelRegistry } from './ModelRegistry';
import { KAFIL_REFERENCE_BASELINE } from './referenceBaseline';
import {
  DEFAULT_SIMULATION_PARAMETERS,
  simulateServiceContinuity,
  type ServiceContinuityParameters,
  type ServiceContinuityResult,
} from './simulation';
import {
  DEFAULT_MONTE_CARLO_OPTIONS,
  runServiceContinuityMonteCarlo,
  type MonteCarloOptions,
  type MonteCarloSummary,
} from './simulationMonteCarlo';

type WorkbenchView = 'overview' | 'architecture' | 'model' | 'simulation' | 'studio' | 'assurance';

const Architecture3DCanvas = React.lazy(() =>
  import('./Architecture3DCanvas').then((module) => ({ default: module.Architecture3DCanvas })),
);

const operationalLayers = ARCHITECTURE_LAYERS.filter((layer) => layer.id !== 'FABRIC');
const sourceModulesInCanvas = KAFIL_SOURCE_MODULES.length;

const navigation: Array<{ id: WorkbenchView; label: string; subtitle: string; icon: LucideIcon }> = [
  { id: 'overview', label: 'نمای کلی', subtitle: 'وضعیت مبنا و پروژه', icon: LayoutDashboard },
  { id: 'architecture', label: 'معماری و مدل', subtitle: 'Canvas و کاوشگر اجزا', icon: Network },
  { id: 'model', label: 'دفتر مدل و ردیابی', subtitle: 'سیستم‌ها، SysML و تخصیص', icon: Boxes },
  { id: 'simulation', label: 'آزمایشگاه شبیه‌سازی', subtitle: 'سناریو و تحلیل حساسیت', icon: Activity },
  { id: 'studio', label: 'استودیوی ارائه', subtitle: 'روایت و خروجی مدل', icon: Presentation },
  { id: 'assurance', label: 'صحت‌سنجی و شواهد', subtitle: 'مبنا، ردیابی و کنترل', icon: ShieldCheck },
];

const viewTitles: Record<WorkbenchView, { title: string; description: string }> = {
  overview: {
    title: 'مرکز مهندسی سیستم',
    description: 'نمای یکپارچه از مدل مرجع، معماری، شواهد و قابلیت‌های آزمایش.',
  },
  architecture: {
    title: 'کاوشگر معماری',
    description: 'مدل لایه‌ای را کاوش کن، از سطح سیستم به ماژول برو و جزئیات هر اتصال را بررسی کن.',
  },
  model: {
    title: 'دفتر مدل و ردیابی',
    description: 'تجزیه سیستم‌ها، بسته‌های SysML، تخصیص ماژول‌ها، سرویس‌ها و نگاشت دیاگرام‌ها.',
  },
  simulation: {
    title: 'آزمایشگاه سناریو',
    description: 'سناریوهای مصنوعی تداوم خدمت را با پارامترهای قابل‌تکرار اجرا و مقایسه کن.',
  },
  studio: {
    title: 'استودیوی ارائه',
    description: 'از یک نسخه مشخص مدل، روایت معماری و خروجی مناسب ارائه تولید کن.',
  },
  assurance: {
    title: 'مرکز صحت‌سنجی',
    description: 'وضعیت منابع، اعتبارسنجی و شواهد هر مبنا را جداگانه مشاهده کن.',
  },
};

function StatusPill({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'good' | 'warning' | 'neutral' | 'info';
}) {
  const toneClass = {
    good: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
    neutral: 'border-slate-200 bg-slate-100 text-slate-600',
    info: 'border-cyan-200 bg-cyan-50 text-cyan-800',
  }[tone];
  return (
    <span className={'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ' + toneClass}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label}
    </span>
  );
}

function MetricCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = 'slate',
}: {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone?: 'slate' | 'teal' | 'copper' | 'blue';
}) {
  const toneClass = {
    slate: 'bg-slate-100 text-slate-600',
    teal: 'bg-teal-50 text-teal-700',
    copper: 'bg-orange-50 text-orange-700',
    blue: 'bg-blue-50 text-blue-700',
  }[tone];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-semibold text-slate-500">{label}</div>
          <div className="mt-2 font-mono text-[27px] font-bold tracking-tight text-slate-900" dir="ltr">{value}</div>
          <div className="mt-1 text-[10px] leading-5 text-slate-500">{hint}</div>
        </div>
        <span className={'flex h-9 w-9 items-center justify-center rounded-xl ' + toneClass}>
          <Icon size={17} />
        </span>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <div className="mb-1 text-[10px] font-bold tracking-[0.18em] text-teal-700" dir="ltr">{eyebrow}</div>}
        <h2 className="text-lg font-black text-slate-900">{title}</h2>
        {description && <p className="mt-1 max-w-3xl text-xs leading-6 text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function Overview({ onNavigate }: { onNavigate: (view: WorkbenchView) => void }) {
  const metrics = KAFIL_REFERENCE_BASELINE.inventory;
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-[#111a22] p-6 text-white shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-teal-300/10" />
        <div className="pointer-events-none absolute -left-8 -top-12 h-48 w-48 rounded-full border border-teal-300/10" />
        <div className="relative z-10 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-teal-300" dir="ltr">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              KAFIL SYSTEMS ENGINEERING ENVIRONMENT
            </div>
            <h1 className="max-w-2xl text-2xl font-black leading-[1.6] sm:text-3xl">
              از مدل معماری تا آزمایش قابل‌تکرار؛
              <span className="block text-teal-300">همه‌چیز از یک مبنای مهندسی‌شده.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-xs leading-7 text-slate-300">
              این محیط، اسناد مرجع کفیل را به مدل قابل کاوش، تحلیل و ارائه تبدیل می‌کند. مبنای معماری از مخزن مرجع خوانده می‌شود و نماها به شناسه‌ها و نسخه همان مبنا متصل می‌مانند.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => onNavigate('architecture')} className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-xs font-black text-slate-950 transition hover:bg-teal-300">
                <Network size={15} />
                ورود به مدل معماری
                <ChevronLeft size={14} />
              </button>
              <button onClick={() => onNavigate('simulation')} className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10">
                <Activity size={15} />
                اجرای آزمایش نمونه
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-300">مبنای متصل</span>
              <StatusPill label="PINNED SNAPSHOT" tone="info" />
            </div>
            <div className="mt-5">
              <div className="font-mono text-sm font-bold text-white" dir="ltr">KAFIL-BASELINE-2026-12-29-001</div>
              <div className="mt-2 text-[10px] text-slate-400">مخزن معماری: LogicGuard/kafil-system-architecture</div>
              <div className="mt-3 rounded-lg bg-black/20 p-3">
                <div className="text-[9px] text-slate-500">COMMIT SHA</div>
                <div className="mt-1 break-all font-mono text-[10px] text-teal-200" dir="ltr">{KAFIL_REFERENCE_BASELINE.repositories.architecture.commitSha}</div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-slate-400">
              <span>ورود داده: فقط خواندنی</span>
              <span className="font-mono" dir="ltr">KASW / 0.1.0</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="REFERENCE INVENTORY"
          title="ابعاد مبنای معماری"
          description="این اعداد از مخزن مرجع و Manifest جاری استخراج شده‌اند؛ تعداد نمای Mermaid با اطلس ۱۳۳‌تایی نمودارهای منبع یکسان نیست."
        />
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <MetricCard label="ماژول‌های منبع" value={String(metrics.sourceModules)} hint="کاتالوگ مرجع ۶۹ ماژولی" icon={Boxes} tone="teal" />
          <MetricCard label="لایه‌های کارکردی" value={String(metrics.functionalLayers)} hint="L1 تا L7؛ با F0 افقی" icon={Layers} tone="blue" />
          <MetricCard label="بسته‌های SysML" value={String(metrics.sysmlManifestPackages)} hint={String(metrics.sysmlSourceFiles) + ' فایل منبع در مخزن'} icon={Code2} tone="copper" />
          <MetricCard label="نماهای معماری" value={String(metrics.mermaidDiagramSources)} hint={String(metrics.sourceDiagramSpecifications) + ' مشخصه در اطلس منبع'} icon={Workflow} tone="slate" />
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeading eyebrow="WORKBENCH MODULES" title="محیط‌های کاری" description="هر محیط یک نمای مستقل از همان مبنای مهندسی است." />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { id: 'architecture' as const, icon: Network, title: 'معماری تعاملی', description: 'لایه‌ها، اجزا، روابط و مشخصات ماژول‌ها', number: '01' },
              { id: 'simulation' as const, icon: Activity, title: 'شبیه‌سازی سناریو', description: 'پارامترها، منحنی ظرفیت و کیفیت تداوم خدمت', number: '02' },
              { id: 'studio' as const, icon: Presentation, title: 'استودیوی ارائه', description: 'چیدمان روایت و خروجی از نسخه مشخص مدل', number: '03' },
              { id: 'assurance' as const, icon: ShieldCheck, title: 'صحت‌سنجی و شواهد', description: 'وضعیت Parser، رندر، نسخه و پذیرش', number: '04' },
            ].map((item) => (
              <button key={item.id} onClick={() => onNavigate(item.id)} className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-right transition hover:border-teal-300 hover:bg-teal-50/40">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-teal-100 group-hover:text-teal-800"><item.icon size={18} /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900">{item.title}</span>
                    <span className="font-mono text-[9px] text-slate-400" dir="ltr">{item.number}</span>
                  </span>
                  <span className="mt-1 block text-[10px] leading-5 text-slate-500">{item.description}</span>
                </span>
                <ChevronLeft size={14} className="mt-1 shrink-0 text-slate-300 transition group-hover:-translate-x-0.5 group-hover:text-teal-700" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeading eyebrow="ASSURANCE SNAPSHOT" title="وضعیت شواهد" />
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div><div className="text-xs font-bold text-slate-800">اعتبارسنجی SysML روی HEAD فعلی</div><div className="mt-1 text-[10px] text-slate-500">Manifest در انتظار گزارش CI نسخه جاری است.</div></div>
              <StatusPill label="PENDING" tone="warning" />
            </div>
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div><div className="text-xs font-bold text-slate-800">رندر Mermaid</div><div className="mt-1 text-[10px] text-slate-500">رندر قبلی ۷۲ از ۷۲؛ بازبینی انطباق مدل باز است.</div></div>
              <StatusPill label="REVIEW OPEN" tone="warning" />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div><div className="text-xs font-bold text-slate-800">پذیرش مالک معماری</div><div className="mt-1 text-[10px] text-slate-500">تصمیم پذیرش در مخزن ثبت نشده است.</div></div>
              <StatusPill label="NOT ACCEPTED" tone="neutral" />
            </div>
          </div>
          <button onClick={() => onNavigate('assurance')} className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold text-teal-800 hover:text-teal-600">
            مشاهده دفتر شواهد
            <ArrowRight size={14} />
          </button>
        </div>
      </section>
    </div>
  );
}

function ArchitectureCanvas({
  selectedLayerId,
  onSelectLayer,
  onSelectModule,
}: {
  selectedLayerId: string;
  onSelectLayer: (layerId: string) => void;
  onSelectModule: (module: SourceModule, layer: LayerSpec) => void;
}) {
  const rowTop = (index: number) => 106 + index * 73;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#101923] p-3 sm:p-5">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#52717b 0.8px, transparent 0.8px)', backgroundSize: '22px 22px' }} />
      <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-300">
          <span className="h-2 w-2 rounded-full bg-teal-400" />
          MODEL-DERIVED VIEW / CANONICAL SOURCE CATALOG
        </div>
        <div className="flex gap-3 text-[9px] text-slate-400">
          <span className="flex items-center gap-1"><span className="h-1.5 w-4 rounded bg-teal-400" /> جریان اطلاعاتی</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-4 rounded border border-dashed border-orange-300" /> F0 افقی</span>
        </div>
      </div>
      <svg viewBox="0 0 940 630" role="img" aria-label="دیاگرام لایه‌ای معماری کفیل" className="relative z-10 w-full">
        <defs>
          <marker id="kafil-flow-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="#58c9b7" strokeWidth="1.2" />
          </marker>
          <linearGradient id="kafil-fabric-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#253f48" />
            <stop offset="50%" stopColor="#244b4a" />
            <stop offset="100%" stopColor="#253f48" />
          </linearGradient>
        </defs>
        <rect x="34" y="16" width="872" height="63" rx="11" fill="url(#kafil-fabric-gradient)" stroke="#b88959" strokeDasharray="7 4" strokeWidth="1.4" />
        <text x="875" y="41" fill="#f6ead9" fontSize="16" textAnchor="end" fontWeight="700">F0 · Common Data Fabric</text>
        <text x="875" y="61" fill="#a8c4c4" fontSize="10" textAnchor="end">بافت داده افقی، قراردادها، منشأ و شواهد — نه لایه هشتم</text>
        <path d="M 470 80 V 96" stroke="#d6aa79" strokeWidth="1.6" strokeDasharray="3 3" />
        {operationalLayers.map((layer, index) => {
          const y = rowTop(index);
          const selected = layer.id === selectedLayerId;
          const layerModules = getSourceModulesForLayer(layer.code);
          return (
            <g key={layer.id} role="button" tabIndex={0} aria-label={'انتخاب ' + layer.titleFa} onClick={() => onSelectLayer(layer.id)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onSelectLayer(layer.id); }} className="cursor-pointer">
              {index < operationalLayers.length - 1 && (
                <path d={'M 470 ' + (y + 58) + ' V ' + (rowTop(index + 1) - 9)} stroke="#58c9b7" strokeWidth="1.5" markerEnd="url(#kafil-flow-arrow)" opacity="0.7" />
              )}
              <rect x="34" y={y} width="872" height="58" rx="9" fill={selected ? '#1c3740' : '#17232d'} stroke={selected ? '#57d2c1' : '#34434e'} strokeWidth={selected ? 2 : 1} />
              <rect x="34" y={y} width="7" height="58" rx="3" fill={layer.colorHex} />
              <text x="875" y={y + 23} fill="#f3f6f7" fontSize="14" fontWeight="700" textAnchor="end">{layer.code} · {layer.titleFa}</text>
              <text x="875" y={y + 42} fill="#9eafb8" fontSize="9" textAnchor="end">{layer.titleEn}</text>
              <text x="61" y={y + 23} fill="#e0b886" fontSize="11" fontWeight="700" textAnchor="start">{layerModules.length} MODULES</text>
              <text x="61" y={y + 40} fill="#81969e" fontSize="8" textAnchor="start">SOURCE GATE CONTROLLED</text>
              {layerModules.slice(0, 3).map((module, moduleIndex) => {
                const x = 225 + moduleIndex * 211;
                return (
                  <g key={module.canonicalId} onClick={(event) => { event.stopPropagation(); onSelectModule(module, layer); }}>
                    <rect x={x} y={y + 10} width="194" height="38" rx="6" fill="#23333d" stroke="#3c525c" />
                    <text x={x + 180} y={y + 25} fill="#78d4c5" fontSize="8" textAnchor="end" fontWeight="700">{module.sourceId}</text>
                    <text x={x + 180} y={y + 39} fill="#e0e7ea" fontSize="9" textAnchor="end">{module.sourceName.length > 22 ? module.sourceName.slice(0, 21) + '…' : module.sourceName}</text>
                  </g>
                );
              })}
              {layerModules.length > 3 && <text x="205" y={y + 35} fill="#96a7ad" fontSize="9" textAnchor="end">+{layerModules.length - 3}</text>}
            </g>
          );
        })}
        <path d="M 18 568 V 110" stroke="#d4a477" strokeWidth="1.4" strokeDasharray="5 5" opacity="0.65" />
        <path d="M 18 110 l -4 8 h 8 z" fill="#d4a477" />
        <text x="12" y="340" fill="#d4a477" fontSize="8" textAnchor="middle" transform="rotate(-90 12 340)">GOVERNED FEEDBACK / HUMAN REVIEW</text>
        <text x="900" y="616" fill="#71848c" fontSize="8" textAnchor="end">SOURCE-LINKED VIEW · 69 CANONICAL MODULES · REVIEW STATUS RETAINED</text>
      </svg>
      <div className="relative mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[9px] text-slate-400">
        <span>برای انتخاب هر لایه یا ماژول روی گره کلیک کن.</span>
        <span className="font-mono" dir="ltr">BASELINE {KAFIL_REFERENCE_BASELINE.repositories.architecture.commitSha.slice(0, 10)}</span>
      </div>
    </div>
  );
}

function ArchitectureExplorer() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>('L6');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'canvas' | '3d' | 'catalog'>('canvas');

  const selectedLayer = ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? ARCHITECTURE_LAYERS[0];
  const allModules = KAFIL_SOURCE_MODULES.map((module) => {
    const layer = ARCHITECTURE_LAYERS.find((candidate) => candidate.code === module.layer);
    return layer ? { module, layer } : null;
  }).filter((entry): entry is { module: SourceModule; layer: LayerSpec } => entry !== null);
  const filteredModules = allModules.filter(({ module, layer }) => {
    const normalized = query.trim().toLocaleLowerCase();
    return !normalized || [
      module.canonicalId,
      module.sourceId,
      module.sourceName,
      module.sourceMission,
      module.sourceAlgorithmOrStack,
      module.implementationClass,
      layer.code,
    ].some((value) => value.toLocaleLowerCase().includes(normalized));
  });
  const selectedModule = allModules.find(({ module }) => module.canonicalId === selectedModuleId)?.module ?? null;

  const chooseModule = (module: SourceModule, layer: LayerSpec) => {
    setSelectedLayerId(layer.id);
    setSelectedModuleId(module.canonicalId);
  };

  return (
    <div className="space-y-5">
      <SectionHeading
        eyebrow="MODEL EXPLORER / F0 + L1–L7"
        title="مدل معماری متصل به مخزن مرجع"
        description="۶۹ ماژول با شناسه‌های canonical، وضعیت مرز پیاده‌سازی و منشأ نگهداری‌شده از مخزن معماری وارد شده‌اند. لایه‌ها F0 را به‌صورت بافت افقی و L1 تا L7 را به‌صورت لایه‌های کارکردی نشان می‌دهند."
        action={<div className="flex flex-wrap rounded-xl border border-slate-200 bg-white p-1"><button onClick={() => setMode('canvas')} className={'rounded-lg px-3 py-2 text-[10px] font-bold ' + (mode === 'canvas' ? 'bg-slate-900 text-white' : 'text-slate-500')}>نمای معماری</button><button onClick={() => setMode('3d')} className={'rounded-lg px-3 py-2 text-[10px] font-bold ' + (mode === '3d' ? 'bg-slate-900 text-white' : 'text-slate-500')}>نمای سه‌بعدی</button><button onClick={() => setMode('catalog')} className={'rounded-lg px-3 py-2 text-[10px] font-bold ' + (mode === 'catalog' ? 'bg-slate-900 text-white' : 'text-slate-500')}>کاتالوگ ۶۹ ماژول</button></div>}
      />
      {mode === 'canvas' ? (
        <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.7fr)]">
          <ArchitectureCanvas selectedLayerId={selectedLayerId} onSelectLayer={(id) => { setSelectedLayerId(id); setSelectedModuleId(null); }} onSelectModule={chooseModule} />
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between gap-2"><StatusPill label="LAYER INSPECTOR" tone="info" /><span className="font-mono text-[10px] text-slate-400" dir="ltr">{selectedLayer.code}</span></div>
              <h3 className="text-base font-black text-slate-900">{selectedLayer.titleFa}</h3>
              <div className="mt-1 font-mono text-[10px] text-slate-500" dir="ltr">{selectedLayer.titleEn}</div>
              <p className="mt-4 text-xs leading-7 text-slate-600">{selectedLayer.mission}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-slate-50 p-3"><div className="text-[9px] text-slate-500">SOURCE TARGET</div><div className="mt-1 font-mono text-xs font-bold text-slate-800" dir="ltr">{selectedLayer.latencySla}</div><div className="mt-1 text-[8px] text-slate-400">نیازمند اندازه‌گیری</div></div>
                <div className="rounded-xl bg-slate-50 p-3"><div className="text-[9px] text-slate-500">CANONICAL MODULES</div><div className="mt-1 font-mono text-xs font-bold text-slate-800" dir="ltr">{getSourceModulesForLayer(selectedLayer.code).length}</div></div>
              </div>
              <div className="mt-4"><div className="mb-2 text-[10px] font-black text-slate-700">فناوری‌ها و ابزارهای ثبت‌شده در اطلس</div><div className="flex flex-wrap gap-1.5">{selectedLayer.technologies.slice(0, 8).map((technology) => <span key={technology} className="rounded-lg border border-slate-200 px-2 py-1 text-[9px] text-slate-600">{technology}</span>)}</div></div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-black text-slate-900">جزئیات ماژول انتخاب‌شده</h3>{selectedModule && <button onClick={() => setSelectedModuleId(null)} aria-label="بستن جزئیات" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={14} /></button>}</div>
              {selectedModule ? (
                <div>
                  <div className="font-mono text-[10px] font-bold text-teal-800" dir="ltr">{selectedModule.canonicalId} · {selectedModule.sourceId}</div>
                  <div className="mt-1 text-sm font-black text-slate-900">{selectedModule.sourceName}</div>
                  <p className="mt-3 text-[11px] leading-6 text-slate-600">{selectedModule.sourceMission}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5"><StatusPill label={getImplementationClassLabel(selectedModule.implementationClass)} tone={getImplementationClassTone(selectedModule.implementationClass)} /><StatusPill label="SOURCE IMPORTED / NOT DESIGN APPROVED" tone="warning" /></div>
                  <div className="mt-3 rounded-xl border border-amber-100 bg-amber-50 p-3"><div className="text-[9px] font-black text-amber-900">مرز مجاز طراحی و پیاده‌سازی</div><p className="mt-1 text-[10px] leading-6 text-amber-950">{selectedModule.implementationBoundary}</p></div>
                  <div className="mt-3 rounded-xl bg-slate-50 p-3"><div className="text-[9px] font-bold text-slate-500">SOURCE ALGORITHM / STACK · UNVERIFIED</div><div className="mt-1 font-mono text-[10px] text-slate-800" dir="ltr">{selectedModule.sourceAlgorithmOrStack}</div></div>
                  <div className="mt-3 flex items-start justify-between gap-2 text-[9px] text-slate-500"><span>هدف منبع، نه SLA تأییدشده:</span><b className="font-mono text-slate-700" dir="ltr">{selectedModule.sourceSlaOrTarget}</b></div>
                  <div className="mt-2 break-all border-t border-slate-100 pt-2 font-mono text-[8px] text-slate-400" dir="ltr">SOURCE BLOB {selectedModule.provenance.sourceBlobSha}</div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-[10px] leading-6 text-slate-500">برای دیدن شناسه canonical، مرز طراحی، وضعیت gate و منشأ منبع، روی یک ماژول در دیاگرام کلیک کن.</div>
              )}
            </div>
          </div>
        </div>
      ) : mode === '3d' ? (
        <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.7fr)]">
          <Suspense fallback={<div className="flex h-[560px] items-center justify-center rounded-2xl border border-slate-800 bg-[#101923] text-xs text-slate-300 sm:h-[650px]"><span className="font-mono text-teal-300" dir="ltr">LOADING THREE.JS SCENE…</span></div>}>
            <Architecture3DCanvas selectedLayerId={selectedLayerId} onSelectLayer={(id) => { setSelectedLayerId(id); setSelectedModuleId(null); }} onSelectModule={(canonicalModuleId) => { const allocationLayer = KAFIL_SOURCE_MODULES.find((module) => module.canonicalId === canonicalModuleId)?.layer; if (allocationLayer) setSelectedLayerId(allocationLayer); setSelectedModuleId(canonicalModuleId); setQuery(canonicalModuleId); setMode('catalog'); }} />
          </Suspense>
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between"><StatusPill label="3D LAYER INSPECTOR" tone="info" /><span className="font-mono text-[10px] text-slate-400" dir="ltr">{selectedLayer.code}</span></div>
              <h3 className="text-base font-black text-slate-900">{selectedLayer.titleFa}</h3>
              <div className="mt-1 font-mono text-[10px] text-slate-500" dir="ltr">{selectedLayer.titleEn}</div>
              <p className="mt-3 text-[11px] leading-7 text-slate-600">{selectedLayer.mission}</p>
              <div className="mt-3 rounded-xl bg-slate-50 p-3"><div className="text-[9px] text-slate-500">CANONICAL SOURCE MODULES</div><div className="mt-1 font-mono text-lg font-bold text-slate-900" dir="ltr">{getSourceModulesForLayer(selectedLayer.code).length}</div></div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-xs font-black text-slate-900">ماژول‌های منتخب این لایه</h3>
              <div className="mt-3 space-y-2">{getSourceModulesForLayer(selectedLayer.code).slice(0, 8).map((module) => <button key={module.canonicalId} onClick={() => { setSelectedModuleId(module.canonicalId); setQuery(module.canonicalId); setMode('catalog'); }} className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-100 p-2 text-right hover:border-teal-300 hover:bg-teal-50"><span className="min-w-0"><span className="block font-mono text-[8px] text-teal-800" dir="ltr">{module.sourceId}</span><span className="mt-1 block truncate text-[10px] font-bold text-slate-700">{module.sourceName}</span></span><ChevronLeft size={13} className="shrink-0 text-slate-400" /></button>)}</div>
            </div>
            <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-[9px] leading-5 text-cyan-900">نمای سه‌بعدی برای پیمایش ساختار و پرزنت است؛ روابط معنایی و وضعیت‌های اعتبارسنجی از مدل مرجع و دفتر شواهد می‌آیند، نه از هندسه سه‌بعدی.</div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="relative mb-4"><Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی شناسه، نام، مأموریت، لایه یا وضعیت gate..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-9 pl-3 text-xs outline-none transition focus:border-teal-400 focus:bg-white" /></div>
            <div className="mb-2 flex items-center justify-between text-[10px] text-slate-500"><span>کاتالوگ منبع نسخه‌بندی‌شده</span><span className="font-mono" dir="ltr">{filteredModules.length} / {allModules.length}</span></div>
            <div className="space-y-2">
              {filteredModules.map(({ module, layer }) => (
                <button key={module.canonicalId} onClick={() => chooseModule(module, layer)} className={'flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-right transition ' + (selectedModuleId === module.canonicalId ? 'border-teal-300 bg-teal-50' : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50')}>
                  <span className="min-w-0"><span className="block font-mono text-[9px] font-bold text-teal-800" dir="ltr">{module.canonicalId} · {module.sourceId} · {layer.code}</span><span className="mt-1 block truncate text-xs font-bold text-slate-800">{module.sourceName}</span><span className="mt-1 block truncate text-[9px] text-slate-500">{getImplementationClassLabel(module.implementationClass)}</span></span>
                  <ChevronLeft size={15} className="shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeading title="جزئیات و مرز طراحی" description="داده‌های اصلی منبع همراه با وضعیت طراحی و محدودیت‌ها حفظ می‌شوند." />
            {selectedModule ? <div className="space-y-3"><div className="font-mono text-[10px] font-bold text-teal-800" dir="ltr">{selectedModule.canonicalId} / {selectedModule.sourceId}</div><div className="text-sm font-black">{selectedModule.sourceName}</div><p className="text-[11px] leading-7 text-slate-600">{selectedModule.sourceMission}</p><StatusPill label={getImplementationClassLabel(selectedModule.implementationClass)} tone={getImplementationClassTone(selectedModule.implementationClass)} /><div className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-[10px] leading-6 text-amber-950">{selectedModule.implementationBoundary}</div><div className="rounded-xl bg-slate-50 p-3 text-[9px] leading-6 text-slate-600"><b>Source mechanism:</b> <span dir="ltr">{selectedModule.sourceAlgorithmOrStack}</span><br /><b>Source target (unverified):</b> <span dir="ltr">{selectedModule.sourceSlaOrTarget}</span><br /><b>Status:</b> {selectedModule.engineeringStatus}</div></div> : <div className="text-[10px] leading-6 text-slate-500">هنوز ماژولی انتخاب نشده است.</div>}
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[10px] leading-6 text-amber-900">
        <span className="flex items-center gap-2"><AlertTriangle size={14} /> کاتالوگ از مخزن معماری وارد شده است؛ تمام ۶۹ رکورد در وضعیت منبع واردشده و طراحی‌نشده باقی می‌مانند تا بازبینی رسمی انجام شود.</span>
        <span className="font-mono" dir="ltr">{sourceModulesInCanvas} CANONICAL SOURCE MODULES</span>
      </div>
    </div>
  );
}

function ParameterSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between gap-2 text-[10px] font-bold text-slate-700">
        <span>{label}</span>
        <span className="font-mono text-teal-800" dir="ltr">{value} {unit}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} className="h-1.5 w-full cursor-pointer accent-teal-600" />
      <span className="mt-1 flex justify-between font-mono text-[8px] text-slate-400" dir="ltr"><span>{min}</span><span>{max}</span></span>
    </label>
  );
}

function SimulationChart({ result }: { result: ServiceContinuityResult }) {
  const maxValue = Math.max(125, result.parameters.demandIndex, result.metrics.endingCapacity);
  const xPosition = (index: number) => 48 + (index / Math.max(1, result.series.length - 1)) * 650;
  const yPosition = (value: number) => 214 - (value / maxValue) * 172;
  const demandPoints = result.series.map((point, index) => xPosition(index) + ',' + yPosition(point.demand)).join(' ');
  const capacityPoints = result.series.map((point, index) => xPosition(index) + ',' + yPosition(point.availableCapacity)).join(' ');
  const gapArea = result.series.map((point, index) => xPosition(index) + ',' + yPosition(point.availableCapacity)).join(' ') + ' ' +
    result.series.slice().reverse().map((point, reverseIndex) => {
      const index = result.series.length - 1 - reverseIndex;
      return xPosition(index) + ',' + yPosition(point.demand);
    }).join(' ');
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div><div className="text-xs font-black text-slate-900">مسیر بازگشت ظرفیت و تقاضا</div><div className="mt-1 text-[9px] text-slate-500">شاخص مصنوعی ظرفیت/تقاضا در هر دوره</div></div>
        <div className="flex gap-3 text-[9px]"><span className="flex items-center gap-1 text-slate-500"><span className="h-1 w-4 rounded bg-slate-500" /> تقاضا</span><span className="flex items-center gap-1 text-teal-700"><span className="h-1 w-4 rounded bg-teal-500" /> ظرفیت در دسترس</span></div>
      </div>
      <svg viewBox="0 0 730 250" className="w-full" role="img" aria-label="نمودار تقاضا و ظرفیت در طول دوره شبیه‌سازی">
        {[0, 1, 2, 3, 4].map((line) => {
          const y = 214 - line * 43;
          return <g key={line}><line x1="48" x2="700" y1={y} y2={y} stroke="#e8edf0" strokeDasharray="3 5" /><text x="36" y={y + 3} textAnchor="end" fill="#94a3b8" fontSize="8">{Math.round((line / 4) * maxValue)}</text></g>;
        })}
        <polygon points={gapArea} fill="#f59e0b" opacity="0.09" />
        <polyline points={demandPoints} fill="none" stroke="#64748b" strokeWidth="2.2" strokeDasharray="6 4" />
        <polyline points={capacityPoints} fill="none" stroke="#0f9b8e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {result.series.filter((point) => point.period === 1 || point.period === result.metrics.firstPeriodRecovered || point.period === result.series.length).map((point) => (
          <circle key={point.period} cx={xPosition(point.period - 1)} cy={yPosition(point.availableCapacity)} r="4.2" fill="#0f9b8e" stroke="white" strokeWidth="2" />
        ))}
        <text x="48" y="238" fill="#94a3b8" fontSize="8">۱</text>
        <text x="700" y="238" fill="#94a3b8" fontSize="8" textAnchor="end">{result.series.length}</text>
        <text x="370" y="248" fill="#94a3b8" fontSize="8" textAnchor="middle">دوره شبیه‌سازی</text>
      </svg>
    </div>
  );
}

function SimulationLab() {
  const [parameters, setParameters] = useState<ServiceContinuityParameters>(DEFAULT_SIMULATION_PARAMETERS);
  const [result, setResult] = useState<ServiceContinuityResult>(() => simulateServiceContinuity(DEFAULT_SIMULATION_PARAMETERS));
  const [runNumber, setRunNumber] = useState(1);
  const [savedRuns, setSavedRuns] = useState<Array<{ id: string; result: ServiceContinuityResult }>>([]);
  const [monteCarloOptions, setMonteCarloOptions] = useState<MonteCarloOptions>(DEFAULT_MONTE_CARLO_OPTIONS);
  const [monteCarloResult, setMonteCarloResult] = useState<MonteCarloSummary | null>(null);
  const updateParameter = (key: keyof ServiceContinuityParameters, value: number) => {
    setParameters((current) => ({ ...current, [key]: value }));
    setMonteCarloResult(null);
  };
  const updateMonteCarloOption = (key: keyof MonteCarloOptions, value: number) => {
    setMonteCarloOptions((current) => ({ ...current, [key]: value }));
    setMonteCarloResult(null);
  };
  const runMonteCarlo = () => setMonteCarloResult(runServiceContinuityMonteCarlo(parameters, monteCarloOptions));
  const runSimulation = () => {
    setResult(simulateServiceContinuity(parameters));
    setRunNumber((current) => current + 1);
  };
  const saveRun = () => {
    const id = 'SIM-' + String(runNumber).padStart(3, '0');
    setSavedRuns((current) => [{ id, result }, ...current.filter((run) => run.id !== id)]);
  };
  const continuity = result.metrics.averageContinuityPercent;
  return (
    <div className="space-y-5">
      <SectionHeading eyebrow="SCENARIO ENGINE / LOCAL PREVIEW" title="آزمایشگاه تداوم خدمت" description="یک شبیه‌سازی قطعی و سبک برای سنجش رفتار ظرفیت در برابر شوک و بازیابی؛ تمام ورودی‌ها مصنوعی و قابل‌تغییر هستند." />
      <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <MetricCard label="میانگین تداوم خدمت" value={continuity.toFixed(1) + '%'} hint="نسبت تقاضای پاسخ‌داده‌شده" icon={Gauge} tone="teal" />
            <MetricCard label="دوره بازیابی" value={result.metrics.firstPeriodRecovered === null ? '—' : String(result.metrics.firstPeriodRecovered)} hint="اولین دوره با پوشش حداقل ۹۹٫۵٪" icon={Clock3} tone="blue" />
            <MetricCard label="بیشینه کمبود" value={result.metrics.peakShortfall.toFixed(1)} hint="شاخص واحد در یک دوره" icon={AlertTriangle} tone="copper" />
            <MetricCard label="کمبود تجمعی" value={result.metrics.totalUnservedDemand.toFixed(1)} hint="مجموع کمبود در کل افق" icon={Activity} tone="slate" />
          </div>
          <SimulationChart result={result} />
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-xs font-black text-slate-900">جدول خروجی دوره‌ای</h3><p className="mt-1 text-[9px] text-slate-500">داده‌های سری زمانی همان اجرای انتخاب‌شده</p></div><StatusPill label="DETERMINISTIC" tone="info" /></div>
            <div className="max-h-64 overflow-auto">
              <table className="w-full border-collapse text-right text-[10px]">
                <thead className="sticky top-0 bg-slate-100 text-slate-600"><tr><th className="p-2">دوره</th><th className="p-2">تقاضا</th><th className="p-2">ظرفیت</th><th className="p-2">پاسخ‌داده‌شده</th><th className="p-2">کمبود</th><th className="p-2">تداوم</th></tr></thead>
                <tbody>{result.series.map((point) => <tr key={point.period} className="border-b border-slate-100 last:border-0"><td className="p-2 font-mono" dir="ltr">{point.period}</td><td className="p-2 font-mono" dir="ltr">{point.demand.toFixed(1)}</td><td className="p-2 font-mono" dir="ltr">{point.availableCapacity.toFixed(1)}</td><td className="p-2 font-mono" dir="ltr">{point.servedDemand.toFixed(1)}</td><td className="p-2 font-mono" dir="ltr">{point.shortfall.toFixed(1)}</td><td className="p-2 font-mono" dir="ltr">{point.continuityPercent.toFixed(1)}%</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between"><div><div className="text-[10px] font-bold tracking-[0.15em] text-teal-700" dir="ltr">MODEL PARAMETERS</div><h3 className="mt-1 text-sm font-black text-slate-900">تعریف سناریو</h3></div><SlidersHorizontal size={18} className="text-slate-400" /></div>
            <div className="space-y-5">
              <ParameterSlider label="شاخص تقاضا" value={parameters.demandIndex} min={40} max={130} unit="index" onChange={(value) => updateParameter('demandIndex', value)} />
              <ParameterSlider label="شدت شوک ظرفیت" value={parameters.capacityShockPercent} min={0} max={80} unit="%" onChange={(value) => updateParameter('capacityShockPercent', value)} />
              <ParameterSlider label="سرعت بازیابی ظرفیت" value={parameters.recoveryPointsPerPeriod} min={0} max={25} unit="pt/period" onChange={(value) => updateParameter('recoveryPointsPerPeriod', value)} />
              <ParameterSlider label="ظرفیت ذخیره" value={parameters.reserveCapacityPercent} min={0} max={40} unit="%" onChange={(value) => updateParameter('reserveCapacityPercent', value)} />
              <ParameterSlider label="افق زمانی" value={parameters.horizonPeriods} min={4} max={48} unit="periods" onChange={(value) => updateParameter('horizonPeriods', value)} />
            </div>
            <button onClick={runSimulation} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-black text-white transition hover:bg-teal-800"><Play size={15} /> اجرای مجدد سناریو</button>
            <button onClick={saveRun} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-[10px] font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50"><CheckCircle2 size={14} /> ثبت در تاریخچه همین نشست</button>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div><div className="text-[9px] font-bold tracking-[0.15em] text-teal-700" dir="ltr">SEEDED MONTE CARLO</div><h3 className="mt-1 text-sm font-black text-slate-900">تحلیل عدم‌قطعیت</h3></div>
              <Workflow size={17} className="text-teal-700" />
            </div>
            <p className="mt-2 text-[9px] leading-5 text-slate-500">تکرارهای قطعی با Seed ثابت؛ دامنه تغییرات صرفاً فرضی و مصنوعی است.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <label className="block"><span className="mb-1 block text-[8px] font-bold text-slate-500">ITERATIONS</span><select value={monteCarloOptions.iterations} onChange={(event) => updateMonteCarloOption('iterations', Number(event.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 font-mono text-[10px]" dir="ltr"><option value={50}>50</option><option value={100}>100</option><option value={250}>250</option><option value={500}>500</option><option value={1000}>1000</option></select></label>
              <label className="block"><span className="mb-1 block text-[8px] font-bold text-slate-500">RANDOM SEED</span><input type="number" min={1} max={2147483647} value={monteCarloOptions.seed} onChange={(event) => updateMonteCarloOption('seed', Math.min(2147483647, Math.max(1, Number(event.target.value) || 1)))} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 font-mono text-[10px]" dir="ltr" /></label>
            </div>
            <div className="mt-4 space-y-4">
              <ParameterSlider label="نوسان تقاضا" value={monteCarloOptions.demandVariabilityPercent} min={0} max={30} unit="%" onChange={(value) => updateMonteCarloOption('demandVariabilityPercent', value)} />
              <ParameterSlider label="دامنه نوسان شدت شوک" value={monteCarloOptions.shockVariabilityPoints} min={0} max={25} unit="pt" onChange={(value) => updateMonteCarloOption('shockVariabilityPoints', value)} />
              <ParameterSlider label="نوسان سرعت بازیابی" value={monteCarloOptions.recoveryVariabilityPercent} min={0} max={50} unit="%" onChange={(value) => updateMonteCarloOption('recoveryVariabilityPercent', value)} />
            </div>
            <button onClick={runMonteCarlo} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-[10px] font-black text-white transition hover:bg-teal-800"><Activity size={14} /> اجرای تحلیل عدم‌قطعیت</button>
            {monteCarloResult && (
              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between gap-2"><span className="text-[9px] font-black text-slate-800">نتایج توزیع تداوم خدمت</span><StatusPill label="SEEDED / REPRODUCIBLE" tone="info" /></div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="rounded-lg bg-slate-50 p-2"><div className="text-[8px] text-slate-500">P10</div><div className="mt-1 font-mono text-sm font-bold" dir="ltr">{monteCarloResult.p10ContinuityPercent.toFixed(1)}%</div></div>
                  <div className="rounded-lg bg-teal-50 p-2"><div className="text-[8px] text-teal-700">MEDIAN</div><div className="mt-1 font-mono text-sm font-bold text-teal-900" dir="ltr">{monteCarloResult.medianContinuityPercent.toFixed(1)}%</div></div>
                  <div className="rounded-lg bg-slate-50 p-2"><div className="text-[8px] text-slate-500">P90</div><div className="mt-1 font-mono text-sm font-bold" dir="ltr">{monteCarloResult.p90ContinuityPercent.toFixed(1)}%</div></div>
                </div>
                <div className="rounded-lg border border-slate-100 p-3">
                  <div className="mb-2 flex items-center justify-between"><span className="text-[8px] font-bold text-slate-600">CONTINUITY DISTRIBUTION</span><span className="font-mono text-[8px] text-slate-400" dir="ltr">{monteCarloResult.options.iterations} RUNS</span></div>
                  <div className="flex h-20 items-end gap-1">
                    {monteCarloResult.distribution.map((bin, index) => {
                      const maxCount = Math.max(1, ...monteCarloResult.distribution.map((item) => item.count));
                      const height = Math.max(3, (bin.count / maxCount) * 100);
                      return <div key={index} title={bin.count + ' runs'} className="flex-1 rounded-t bg-teal-600/80" style={{ height: height + '%' }} />;
                    })}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[7px] text-slate-400" dir="ltr"><span>{monteCarloResult.p10ContinuityPercent.toFixed(0)}%</span><span>{monteCarloResult.p90ContinuityPercent.toFixed(0)}%</span></div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[9px]">
                  <div className="rounded-lg bg-amber-50 p-2"><div className="text-[8px] text-amber-800">P(CONTINUITY BELOW 95%)</div><div className="mt-1 font-mono font-bold text-amber-950" dir="ltr">{monteCarloResult.probabilityBelow95Percent.toFixed(1)}%</div></div>
                  <div className="rounded-lg bg-slate-50 p-2"><div className="text-[8px] text-slate-500">MEAN UNSERVED</div><div className="mt-1 font-mono font-bold text-slate-900" dir="ltr">{monteCarloResult.meanUnservedDemand.toFixed(1)}</div></div>
                </div>
                <div className="break-all font-mono text-[7px] text-slate-400" dir="ltr">{monteCarloResult.engine} · SEED {monteCarloResult.options.seed}</div>
                <p className="text-[8px] leading-5 text-slate-500">{monteCarloResult.limitations[0]}</p>
              </div>
            )}
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-[10px] font-black text-amber-900"><AlertTriangle size={14} /> محدودیت مدل</div>
            <p className="mt-2 text-[10px] leading-6 text-amber-900">این موتور، پیش‌نمایش محلی مرورگر است؛ نه KASW-X و نه یک شبیه‌ساز کالیبره. خروجی آن نباید به‌عنوان پیش‌بینی، تأیید علمی یا مبنای تصمیم عملیاتی استفاده شود.</p>
            <div className="mt-3 border-t border-amber-200 pt-2 font-mono text-[9px] text-amber-800" dir="ltr">{result.engine}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-black text-slate-900">تاریخچه اجرا</h3><span className="font-mono text-[9px] text-slate-400" dir="ltr">{savedRuns.length} SAVED</span></div>
            {savedRuns.length === 0 ? <div className="rounded-lg bg-slate-50 p-3 text-[10px] leading-6 text-slate-500">هنوز اجرایی در تاریخچه این نشست ثبت نشده است.</div> : <div className="space-y-2">{savedRuns.map((run) => <div key={run.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 p-2"><div><div className="font-mono text-[9px] font-bold text-slate-700" dir="ltr">{run.id}</div><div className="mt-1 text-[9px] text-slate-500">تداوم {run.result.metrics.averageContinuityPercent.toFixed(1)}٪</div></div><button onClick={() => { setResult(run.result); setParameters(run.result.parameters); }} className="rounded-lg bg-slate-100 px-2 py-1.5 text-[9px] font-bold text-slate-600 hover:bg-teal-50 hover:text-teal-800">بارگذاری</button></div>)}</div>}
          </div>
        </aside>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-[10px] leading-6 text-slate-500">
        <b className="text-slate-700">فرض‌های مدل:</b> تقاضا در افق ثابت است؛ ظرفیت ذخیره به ظرفیت هدف اضافه می‌شود؛ بازیابی ظرفیت خطی و قطعی است. هیچ داده شخصی، عملیاتی یا متصل به شبکه واقعی در این اجرا استفاده نمی‌شود.
      </div>
    </div>
  );
}

function PresentationStudio() {
  const [selected, setSelected] = useState<string[]>(['overview', 'architecture', 'assurance']);
  const [presenterMode, setPresenterMode] = useState(false);
  const sections = [
    { id: 'overview', title: 'معرفی و محدوده سامانه', description: 'هدف، مرز سیستم و مبنای ارائه' },
    { id: 'architecture', title: 'معماری هفت‌لایه و F0', description: 'ساختار لایه‌ای، ماژول‌ها و جریان داده' },
    { id: 'assurance', title: 'وضعیت اعتبارسنجی', description: 'شواهد parser، رندر و پذیرش' },
    { id: 'simulation', title: 'نمونه شبیه‌سازی', description: 'نمایش روش سناریو و خروجی مصنوعی' },
  ];
  const toggleSection = (id: string) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  return (
    <div className="space-y-5">
      <SectionHeading eyebrow="MODEL-DRIVEN STORYBOARD" title="استودیوی ارائه" description="اسلایدها و روایت‌ها باید از نسخه ثابت مدل ساخته شوند؛ این مرحله ساختار انتخاب نما و قالب چاپ را فراهم می‌کند." action={<button onClick={() => setPresenterMode((current) => !current)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-700 hover:border-teal-300">{presenterMode ? 'خروج از حالت ارائه' : 'پیش‌نمایش حالت ارائه'}</button>} />
      <div className="grid gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-black text-slate-900">ساختار روایت</h3>
          <p className="mt-1 text-[10px] leading-6 text-slate-500">بخش‌های موردنیاز را برای خروجی انتخاب کن.</p>
          <div className="mt-4 space-y-2">{sections.map((section, index) => <label key={section.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-100 p-3 hover:bg-slate-50"><input type="checkbox" checked={selected.includes(section.id)} onChange={() => toggleSection(section.id)} className="mt-1 accent-teal-700" /><span className="min-w-0"><span className="block text-xs font-bold text-slate-800">{section.title}</span><span className="mt-1 block text-[9px] text-slate-500">{section.description}</span></span><span className="mr-auto font-mono text-[9px] text-slate-400" dir="ltr">{String(index + 1).padStart(2, '0')}</span></label>)}</div>
          <button disabled={selected.length === 0} onClick={() => window.print()} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-black text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"><Printer size={15} /> چاپ / ذخیره PDF</button>
          <div className="mt-3 text-[9px] leading-5 text-slate-400">خروجی فعلی از قابلیت چاپ مرورگر استفاده می‌کند؛ موتور نشر چنداسلایدی و خروجی PDF مستقل در مراحل بعدی اضافه می‌شود.</div>
        </div>
        <div className={presenterMode ? 'rounded-2xl border border-teal-300 bg-[#101923] p-5 text-white shadow-2xl' : 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-4">
            <div><div className="text-[9px] font-bold tracking-[0.2em] text-teal-600" dir="ltr">KAFIL / ENGINEERING BRIEF</div><h3 className="mt-1 text-lg font-black">اطلس مهندسی سامانه کفیل</h3></div>
            <div className="font-mono text-[9px] opacity-50" dir="ltr">SNAPSHOT 2026-12-29</div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {sections.filter((section) => selected.includes(section.id)).map((section, index) => <div key={section.id} className={presenterMode ? 'rounded-xl border border-white/10 bg-white/5 p-4' : 'rounded-xl border border-slate-100 bg-slate-50 p-4'}><div className="font-mono text-[9px] text-teal-600" dir="ltr">SECTION {String(index + 1).padStart(2, '0')}</div><div className="mt-2 text-sm font-black">{section.title}</div><p className={presenterMode ? 'mt-2 text-[10px] leading-6 text-slate-300' : 'mt-2 text-[10px] leading-6 text-slate-500'}>{section.description}</p></div>)}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-current/10 pt-4 text-[9px] opacity-60"><span>مبنای مرجع: {KAFIL_REFERENCE_BASELINE.repositories.architecture.owner + '/' + KAFIL_REFERENCE_BASELINE.repositories.architecture.name}</span><span className="font-mono" dir="ltr">{selected.length} SECTIONS SELECTED</span></div>
        </div>
      </div>
    </div>
  );
}

function AssuranceDesk() {
  const baseline = KAFIL_REFERENCE_BASELINE;
  const rows = [
    { label: 'مرجع SysML v2', value: baseline.assurance.sysmlParser.currentHeadStatus, note: 'وضعیت Manifest در HEAD جاری', tone: 'warning' as const, link: 'https://github.com/LogicGuard/kafil-system-architecture/blob/main/sysml/model-manifest.json' },
    { label: 'آخرین اجرای موفق Parser', value: baseline.assurance.sysmlParser.lastSuccessfulRunId, note: 'اجرای موفق مربوط به Commit قدیمی‌تر است؛ برای HEAD جاری کافی نیست.', tone: 'info' as const, link: 'https://github.com/LogicGuard/kafil-system-architecture/actions' },
    { label: 'رندر نمودارهای Mermaid', value: '72 / 72', note: 'رندر قبلی موفق؛ بازبینی بصری و انطباق با مدل باز است.', tone: 'warning' as const, link: 'https://github.com/LogicGuard/kafil-system-architecture/tree/main/docs/diagrams' },
    { label: 'پذیرش مبنای معماری', value: baseline.assurance.architectureOwnerAcceptance, note: 'تصمیم مالک سامانه هنوز در مبنای مرجع ثبت نشده است.', tone: 'neutral' as const, link: 'https://github.com/LogicGuard/kafil-system-architecture' },
  ];
  return (
    <div className="space-y-5">
      <SectionHeading eyebrow="MODEL ASSURANCE / SOURCE OF TRUTH" title="دفتر مبنا و شواهد" description="اعتبارسنجی نحوی، سازگاری معنایی، انطباق نما و پذیرش مالک چهار ادعای متفاوت‌اند و نباید در یک وضعیت سبز ادغام شوند." />
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-black text-slate-900">مخازن و نسخه‌های مبنا</h3>
          <div className="mt-4 space-y-4">
            <div className="rounded-xl bg-slate-50 p-3"><div className="mb-1 flex items-center justify-between"><span className="text-[10px] font-bold text-slate-600">اپلیکیشن مهندسی</span><StatusPill label="WORKING BRANCH" tone="info" /></div><a href="https://github.com/LogicGuard/kafil.arch/tree/feat/engineering-workbench-foundation" target="_blank" rel="noreferrer" className="text-xs font-bold text-slate-900 hover:text-teal-800" dir="ltr">LogicGuard/kafil.arch <ExternalLink size={11} className="mr-1 inline" /></a><div className="mt-2 break-all font-mono text-[9px] text-slate-500" dir="ltr">{baseline.repositories.application.commitSha}</div></div>
            <div className="rounded-xl bg-slate-50 p-3"><div className="mb-1 flex items-center justify-between"><span className="text-[10px] font-bold text-slate-600">مخزن مرجع معماری</span><StatusPill label="READ ONLY SNAPSHOT" tone="good" /></div><a href="https://github.com/LogicGuard/kafil-system-architecture/tree/main" target="_blank" rel="noreferrer" className="text-xs font-bold text-slate-900 hover:text-teal-800" dir="ltr">LogicGuard/kafil-system-architecture <ExternalLink size={11} className="mr-1 inline" /></a><div className="mt-2 break-all font-mono text-[9px] text-slate-500" dir="ltr">{baseline.repositories.architecture.commitSha}</div></div>
          </div>
          <div className="mt-4 rounded-xl border border-teal-100 bg-teal-50 p-3 text-[10px] leading-6 text-teal-900">قاعده یکپارچگی: داده‌های مرجع در مخزن معماری نگهداری می‌شوند؛ اپلیکیشن فقط Snapshot نسخه‌بندی‌شده را می‌خواند. هر تغییر منبع باید از مسیر بازبینی‌شده به مخزن مرجع برگردد.</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-black text-slate-900">وضعیت شواهد</h3>
          <div className="mt-3 space-y-3">{rows.map((row) => <div key={row.label} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0"><div className="flex items-center justify-between gap-2"><span className="text-xs font-bold text-slate-800">{row.label}</span><StatusPill label={row.value.length > 20 ? row.value.slice(0, 18) + '…' : row.value} tone={row.tone} /></div><p className="mt-1 text-[9px] leading-5 text-slate-500">{row.note}</p><a className="mt-1 inline-flex items-center gap-1 text-[9px] font-bold text-teal-800 hover:underline" href={row.link} target="_blank" rel="noreferrer">مشاهده منبع <ExternalLink size={10} /></a></div>)}</div>
        </div>
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-2 text-xs font-black text-amber-950"><AlertTriangle size={15} /> اختلاف نسخه اسناد مرجع</div>
        <p className="mt-2 text-[10px] leading-6 text-amber-900">Manifest جاری ۴۷ بسته SysML را ثبت می‌کند و درخت مخزن نیز ۴۷ فایل SysML دارد؛ با این حال بعضی اسناد قدیمی‌تر ۴۶ بسته را گزارش می‌کنند. در این Workbench مقدار Manifest جاری مبنا قرار گرفته و این ناسازگاری مستنداتی به‌عنوان مورد همگام‌سازی باز می‌ماند.</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-black text-slate-900">خط لوله‌های کنترل کیفیت</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { name: 'Parser / Resolution', status: 'Pending current HEAD', icon: Code2 },
            { name: 'Schema / API contracts', status: 'Validation evidence required', icon: Database },
            { name: 'Diagram rendering', status: 'Prior render pass', icon: Workflow },
            { name: 'Visual model conformance', status: 'Review not complete', icon: ShieldCheck },
          ].map((item) => <div key={item.name} className="rounded-xl border border-slate-100 p-3"><item.icon size={17} className="text-teal-700" /><div className="mt-3 text-[10px] font-bold text-slate-800">{item.name}</div><div className="mt-1 text-[9px] leading-5 text-slate-500">{item.status}</div></div>)}
        </div>
      </div>
    </div>
  );
}

export function EngineeringWorkbench({ onOpenMonograph }: { onOpenMonograph: () => void }) {
  const [activeView, setActiveView] = useState<WorkbenchView>('overview');
  const active = viewTitles[activeView];
  const activeNavigation = navigation.find((item) => item.id === activeView);
  return (
    <div dir="rtl" className="min-h-screen bg-[#eef2f2] font-['Vazirmatn'] text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-[258px] shrink-0 flex-col bg-[#111a22] px-4 py-5 text-white lg:flex">
          <div className="flex items-center gap-3 border-b border-white/10 px-2 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/40 bg-white/5 p-2"><KafilVectorLogo size={28} variant="white" /></div>
            <div><div className="text-lg font-black tracking-tight">کفیل <span className="font-mono text-teal-300" dir="ltr">KAFIL</span></div><div className="font-mono text-[8px] tracking-[0.18em] text-slate-400" dir="ltr">ENGINEERING WORKBENCH</div></div>
          </div>
          <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center justify-between"><span className="text-[9px] font-bold text-slate-400">PROJECT WORKSPACE</span><span className="h-1.5 w-1.5 rounded-full bg-teal-300" /></div>
            <div className="mt-2 text-sm font-black">KAFIL Platform</div>
            <div className="mt-1 font-mono text-[9px] text-slate-400" dir="ltr">BASELINE / 2026.12.29</div>
          </div>
          <div className="mt-6 px-2 text-[9px] font-bold tracking-[0.2em] text-slate-500">WORKSPACES</div>
          <nav className="mt-2 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return <button key={item.id} onClick={() => setActiveView(item.id)} className={'group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-right transition ' + (isActive ? 'bg-teal-400 text-slate-950 shadow-lg shadow-teal-950/20' : 'text-slate-300 hover:bg-white/5 hover:text-white')}><Icon size={17} /><span className="min-w-0 flex-1"><span className="block text-xs font-black">{item.label}</span><span className={'mt-1 block text-[9px] ' + (isActive ? 'text-slate-700' : 'text-slate-500')}>{item.subtitle}</span></span>{isActive && <ChevronLeft size={14} />}</button>;
            })}
          </nav>
          <div className="mt-auto space-y-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-300"><GitBranch size={13} className="text-teal-300" /> WORKING BRANCH</div>
              <div className="mt-2 break-all font-mono text-[9px] leading-5 text-teal-200" dir="ltr">feat/engineering-workbench-foundation</div>
            </div>
            <button onClick={onOpenMonograph} className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-[10px] font-bold text-slate-300 transition hover:border-teal-300 hover:text-white"><BookOpen size={14} /> مشاهده مونوگراف مرجع</button>
            <div className="px-2 text-[8px] text-slate-600" dir="ltr">KASW / PRODUCT SHELL 0.1.0</div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111a22] p-2 lg:hidden"><KafilVectorLogo size={23} variant="white" /></div>
                <div><div className="flex items-center gap-2"><h1 className="text-sm font-black text-slate-900">{active.title}</h1><span className="hidden rounded-md bg-teal-50 px-2 py-1 font-mono text-[8px] font-bold text-teal-800 sm:inline" dir="ltr">KASW</span></div><p className="mt-1 text-[9px] text-slate-500">{active.description}</p></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-2 text-[9px] text-slate-500 md:flex"><GitCommitHorizontal size={12} /><span className="font-mono" dir="ltr">{KAFIL_REFERENCE_BASELINE.repositories.architecture.commitSha.slice(0, 7)}</span></div>
                <button onClick={onOpenMonograph} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[9px] font-bold text-slate-700 hover:border-teal-300 hover:text-teal-800"><FileBarChart size={13} /> مونوگراف</button>
              </div>
            </div>
            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5 lg:hidden">
              {navigation.map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => setActiveView(item.id)} className={'flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-[9px] font-bold ' + (activeView === item.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600')}><Icon size={12} />{item.label}</button>; })}
            </div>
          </header>

          <main className="mx-auto max-w-[1640px] p-4 sm:p-6 xl:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[9px] text-slate-500"><span>پروژه</span><ChevronLeft size={11} /><span className="font-bold text-slate-700">KAFIL</span><ChevronLeft size={11} /><span>{activeNavigation?.label}</span></div>
              <div className="flex items-center gap-2"><StatusPill label="SNAPSHOT PINNED" tone="info" /><StatusPill label="LOCAL PREVIEW" tone="neutral" /></div>
            </div>
            {activeView === 'overview' && <Overview onNavigate={setActiveView} />}
            {activeView === 'architecture' && <ArchitectureExplorer />}
            {activeView === 'model' && <ModelRegistry />}
            {activeView === 'simulation' && <SimulationLab />}
            {activeView === 'studio' && <PresentationStudio />}
            {activeView === 'assurance' && <AssuranceDesk />}
            <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-[9px] text-slate-400">
              <span>KAFIL / Systems Engineering & Simulation Workbench</span>
              <span className="font-mono" dir="ltr">REFERENCE {KAFIL_REFERENCE_BASELINE.repositories.architecture.commitSha.slice(0, 12)} · APP CATALOG {sourceModulesInCanvas}</span>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
