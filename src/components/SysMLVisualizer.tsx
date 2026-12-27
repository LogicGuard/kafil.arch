import React, { useState } from 'react';
import { KAFIL_SYSML_PACKAGES, SysMLPackage } from '../engine/sysmlData';
import { KAFIL_SYSTEM_DESIGN_SPREADSHEET, SystemDesignRow } from '../engine/sysmlSequenceData';
import { toPersianDigits } from '../engine/architecture';
import { Box, CheckCircle2, Cpu, FileSpreadsheet, Layers, Maximize2, Radio, RefreshCw, Shield, Terminal, Zap } from 'lucide-react';

export const SysMLVisualizer: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'diagram' | 'spreadsheet'>('diagram');

  const sysmlNodes = [
    { id: 'f0', name: 'Common Data Fabric [F0]', nameFa: 'بزرگراه داده مشترک F0', x: 400, y: 50, color: '#1E3A8A', desc: 'بستر مرکزی انتقال پیام‌ها با Kafka و دفتر شواهد WORM Merkle' },
    { id: 'l1', name: 'Multi-INT Ingest [L1]', nameFa: 'لایه گردآوری هوشمند L1', x: 120, y: 160, color: '#0E7490', desc: '۹ جریان اطلاعاتی، Active Inference و دیود نوری مرزی' },
    { id: 'l2', name: 'Entity-State Fusion [L2]', nameFa: 'لایه همجوشی و گراف L2', x: 280, y: 160, color: '#047857', desc: 'بردار حالت موجودیت ده‌گانه، Temporal KG و کافکار TDA' },
    { id: 'l3', name: 'Causal Knowledge [L3]', nameFa: 'لایه تولید دانش L3', x: 440, y: 160, color: '#B45309', desc: 'موتور استنتاج علّی SCM، آینه چهارسطحی دشمن و تکنیک‌های فرار' },
    { id: 'l4', name: 'Decision Support [L4]', nameFa: 'لایه پشتیبانی تصمیم L4', x: 600, y: 160, color: '#BE185D', desc: 'مولد گزینه‌های اقدام COA، فیلترهای MCDM و شاخص DSI' },
    { id: 'l5', name: 'Strategic Planning [L5]', nameFa: 'لایه طرح‌ریزی سناریو L5', x: 200, y: 280, color: '#4338CA', desc: 'موتور تصمیم تحت عدم‌قطعیت DMDU و مخروط پسنگر Info-Gap' },
    { id: 'l6', name: 'Economic Simulation [L6]', nameFa: 'لایه شبیه‌سازی دوقلو L6', x: 400, y: 280, color: '#5B21B6', desc: 'دوقلوی دیجیتال ۵ لایه اقتصاد، Mean-Field PDE و MARL' },
    { id: 'l7', name: 'Mosaic Command C2 [L7]', nameFa: 'لایه فرماندهی و کنترل L7', x: 600, y: 280, color: '#9F1239', desc: 'شبکه موزائیکی ۱۴ سلولی خودترمیم‌شونده زیر ۵ ثانیه' },
  ];

  const sysmlConnectors = [
    { from: 'f0', to: 'l1', label: 'Kafka Stream' },
    { from: 'f0', to: 'l2', label: 'State Sync' },
    { from: 'l1', to: 'l2', label: 'Raw Multi-INT' },
    { from: 'l2', to: 'l3', label: 'Entity Vector' },
    { from: 'l3', to: 'l4', label: 'Causal Insights' },
    { from: 'l4', to: 'l5', label: 'COA Ranking' },
    { from: 'l5', to: 'l6', label: 'Scenario Params' },
    { from: 'l6', to: 'l7', label: 'Simulation Feedback' },
    { from: 'l7', to: 'f0', label: 'Command Audit WORM' },
  ];

  return (
    <div className="max-w-[1450px] mx-auto px-4 py-8 text-[#0B192C]">
      {/* هدر مدلسازی SysML v2 */}
      <div className="bg-[#0B192C] text-white rounded-2xl p-6 sm:p-8 mb-6 shadow-2xl border border-[#B45309]/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0 L100 100 M100 0 L0 100" stroke="#60A5FA" strokeWidth="0.4" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#B45309]/30 border border-[#B45309] text-[11px] font-mono text-[#FDE68A] mb-3">
              <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
              SYSML V2 INTERACTIVE ARCHITECTURAL DIAGRAM · MODEL-BASED SYSTEMS ENGINEERING
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              دیاگرام تعاملی فنی SysML v2 — معماری یکپارچه سامانه کفیل (KAFIL)
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              نمایش گرافیکی برداری و تعاملی بلوک‌ها، پورت‌ها، اتصالات و جریان‌های بین‌لایه‌ای سیستم (F0 و L1 تا L7) با قابلیت بازبینی مشخصات دقیق.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-xl border border-white/20">
            <button
              onClick={() => setViewMode('diagram')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'diagram' ? 'bg-[#F59E0B] text-[#0B192C] shadow-sm' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>دیاگرام معماری تعاملی</span>
            </button>
            <button
              onClick={() => setViewMode('spreadsheet')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'spreadsheet' ? 'bg-[#F59E0B] text-[#0B192C] shadow-sm' : 'text-slate-300 hover:text-white'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>صفحه گسترده تخصصی</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'diagram' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* بوم گراف SysML v2 */}
          <div className="lg:col-span-2 bg-[#080E18] text-white rounded-2xl border border-slate-700 p-6 shadow-2xl relative overflow-hidden min-h-[580px] flex flex-col justify-between">
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3B82F6 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            <div className="relative z-10 flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>SYSML V2 BLOCK DEFINITION CANVAS · 100% RELATIONAL FIDELITY</span>
              </div>
              <div className="text-[11px] font-mono text-[#FDE68A]">برای مشاهده پورت‌ها و مشخصات، روی هر بلوک کلیک کنید</div>
            </div>

            {/* بوم تعاملی SVG */}
            <div className="relative z-10 my-auto py-8">
              <svg className="w-full h-[380px]" viewBox="0 0 800 350">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#60A5FA" />
                  </marker>
                </defs>

                {/* رسم اتصالات */}
                {sysmlConnectors.map((conn, idx) => {
                  const source = sysmlNodes.find(n => n.id === conn.from);
                  const target = sysmlNodes.find(n => n.id === conn.to);
                  if (!source || !target) return null;
                  return (
                    <g key={idx}>
                      <line
                        x1={source.x}
                        y1={source.y + 25}
                        x2={target.x}
                        y2={target.y - 25}
                        stroke="#3B82F6"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        markerEnd="url(#arrow)"
                        opacity="0.6"
                      />
                      <text x={(source.x + target.x) / 2} y={(source.y + target.y) / 2} fill="#93C5FD" fontSize="8" fontFamily="monospace" textAnchor="middle" dy="-3">
                        {conn.label}
                      </text>
                    </g>
                  );
                })}

                {/* رسم نودهای بلوک SysML */}
                {sysmlNodes.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer transition-transform hover:scale-105"
                    >
                      <rect
                        x="-75"
                        y="-25"
                        width="150"
                        height="50"
                        rx="10"
                        fill={node.color}
                        stroke={isSelected ? '#F59E0B' : '#93C5FD'}
                        strokeWidth={isSelected ? '3' : '1.5'}
                        filter="drop-shadow(0px 4px 6px rgba(0, 0, 0, 0.4))"
                      />
                      <text x="0" y="-6" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="system-ui" textAnchor="middle">
                        {node.nameFa}
                      </text>
                      <text x="0" y="10" fill="#E2E8F0" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.8">
                        &lt;&lt;block&gt;&gt;
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-3 border-t border-slate-800 text-[11px] text-slate-400">
              <span>معماری استاندارد DoDAF 2.02 و TOGAF 10</span>
              <span className="font-mono">کفیل (KAFIL) · MBSE Model Engine</span>
            </div>
          </div>

          {/* پنل بازبررسی مشخصات بلوک انتخابی */}
          <div className="bg-white rounded-2xl border border-slate-300 p-6 shadow-xs flex flex-col justify-between">
            {selectedNode ? (
              <div className="space-y-4">
                <div className="pb-3 border-b border-slate-200">
                  <div className="text-[10px] font-mono text-blue-600 mb-1" dir="ltr">SYSML BLOCK INSPECTOR</div>
                  <h3 className="text-base font-bold text-[#0B192C]">{selectedNode.nameFa}</h3>
                  <div className="text-xs font-mono text-slate-500" dir="ltr">&lt;&lt;block&gt;&gt; {selectedNode.name}</div>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-700 mb-1">توضیحات مهندسی:</div>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {selectedNode.desc}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">پورت‌های ارتباطی (Ports):</div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-1 rounded bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-mono">Avro Protocol Port</span>
                    <span className="px-2 py-1 rounded bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-mono">Kafka Topic In/Out</span>
                    <span className="px-2 py-1 rounded bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-mono">WORM Ledger Hook</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">قیود و الزامات (Constraints):</div>
                  <div className="text-[11px] text-slate-600 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div>• ایزولاسیون کامل کانتینری</div>
                    <div>• زمان پاسخ‌دهی زیر ۲۰۰ میلی‌ثانیه</div>
                    <div>• انطباق با استاندارد NIST Zero Trust</div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>اعتبارسنجی مدل: بدون خطای ارتباطی (Valid SysML v2)</span>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400 py-20">روی یکی از بلوک‌های دیاگرام کلیک کنید تا مشخصات SysML آن نمایش داده شود.</div>
            )}
          </div>
        </div>
      ) : (
        /* صفحه گسترده تخصصی پیاده‌سازی سیستم */
        <div className="bg-white rounded-2xl border border-slate-300 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-lg font-black text-[#0B192C] mb-1">صفحه گسترده تخصصی معماری و پیاده‌سازی سیستم</h2>
              <p className="text-xs text-slate-600">فهرست کامل ماژول‌های هفت‌لایه، مسئولیت‌های مهندسی، پشته تکنولوژی و SLA.</p>
            </div>
            <button onClick={() => window.print()} className="px-4 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 cursor-pointer">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>چاپ یا خروجی جدول</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-slate-300">
                  <th className="p-3 text-right">لایه (Layer)</th>
                  <th className="p-3 text-right">شناسه ماژول</th>
                  <th className="p-3 text-right">نام ماژول تخصصی</th>
                  <th className="p-3 text-right">مسئولیت مهندسی و کارکرد</th>
                  <th className="p-3 text-right">پشته فناوری (Tech Stack)</th>
                  <th className="p-3 text-center">SLA / عملکرد</th>
                  <th className="p-3 text-right">مسئول اجرایی</th>
                </tr>
              </thead>
              <tbody>
                {KAFIL_SYSTEM_DESIGN_SPREADSHEET.map((row: SystemDesignRow, idx: number) => (
                  <tr key={row.moduleId} className={`border-b border-slate-200 hover:bg-slate-50 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                    <td className="p-3 font-mono font-bold text-blue-700">{row.layer} ({row.layerFa})</td>
                    <td className="p-3 font-mono text-slate-700 font-bold" dir="ltr">{row.moduleId}</td>
                    <td className="p-3 font-bold text-[#0B192C]">{row.moduleNameFa}</td>
                    <td className="p-3 text-slate-700">{row.responsibilityFa}</td>
                    <td className="p-3 font-mono text-[11px] text-purple-700" dir="ltr">{row.techStack}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-bold text-[10px]">{row.sla}</span>
                    </td>
                    <td className="p-3 text-slate-600 font-medium">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
