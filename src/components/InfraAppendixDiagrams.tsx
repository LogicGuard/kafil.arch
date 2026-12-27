import React from 'react';
import {
  DiagramCanvas,
  LTR_TEXT,
  OpticalDiodeSymbol,
  PALETTE,
  RTL_TEXT,
} from './DiagramPrimitives';

/**
 * شکل ۲۹: توپولوژی فیزیکی کلاستر GPU، شبکه ۱۰۰GbE Clos و تفکیک دامنه‌های Air-Gap (CPX-01 تا CPX-05)
 */
export const InfraClusterTopologyDiagram: React.FC = () => (
  <DiagramCanvas height={294} showGrid ariaLabel="توپولوژی فیزیکی کلاستر GPU و شبکه ۱۰۰GbE">
    {/* Header Banner */}
    <rect x="14" y="8" width="652" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="654" y="22.5" textAnchor="start" fill={PALETTE.darkTeal} fontSize="9.2" fontWeight="800" style={RTL_TEXT}>
      توپولوژی فیزیکی دیتاسنتر کفیل — تفکیک ۳ ناحیه امنیتی (۱۰۰GbE Spine-Leaf + Air-Gap Surface-4)
    </text>
    <text x="26" y="22.5" textAnchor="start" fill={PALETTE.darkCopper} fontSize="8" fontFamily="monospace" fontWeight="700" style={LTR_TEXT}>
      CAPEX: 38,000 MT · 60U / 35kW
    </text>

    {/* Zone 1: External & DMZ Perimeter with Hardware Optical Data Diodes (Left column: x=14..186) */}
    <rect x="14" y="36" width="172" height="248" rx="2" fill={PALETTE.layers.L2.fill} stroke={PALETTE.layers.L2.stroke} strokeWidth="1.2" strokeDasharray="4 2" />
    <rect x="14" y="36" width="172" height="20" rx="1.5" fill={PALETTE.layers.L2.stroke} />
    <text x="100" y="49.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" style={RTL_TEXT}>
      منطقه ۱: مرز ورودی و دیود نوری (CPX-04)
    </text>

    <rect x="24" y="64" width="152" height="40" rx="1.5" fill={PALETTE.panelBg} stroke={PALETTE.layers.L2.stroke} strokeWidth="1" />
    <text x="100" y="80" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      ۹ جریان ورودی Multi-INT
    </text>
    <text x="100" y="94" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.3" style={LTR_TEXT}>
      AIS / SWIFT / OSINT / SAR
    </text>

    {/* Optical Diode Arrow */}
    <line x1="100" y1="104" x2="100" y2="120" stroke={PALETTE.layers.L2.stroke} strokeWidth="1.8" markerEnd="url(#sep6-arrow-crimson)" />

    <rect x="24" y="124" width="152" height="58" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkCopper} strokeWidth="1.1" />
    <OpticalDiodeSymbol x={40} y={136} color={PALETTE.darkCopper} />
    <text x="110" y="139" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="7.9" fontWeight="800" style={RTL_TEXT}>
      ۲ جفت دیود نوری TX→|RX
    </text>
    <text x="100" y="155" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="7.2" style={RTL_TEXT}>
      ایزولاسیون سخت‌افزاری بدون مسیر برگشت
    </text>
    <text x="100" y="170" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="7.1" style={LTR_TEXT}>
      CDS Inspector + Fiber TX Only
    </text>

    <rect x="24" y="190" width="152" height="40" rx="1.5" fill={PALETTE.panelBg} stroke={PALETTE.layers.L3.stroke} strokeWidth="1.1" />
    <text x="100" y="206" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      ماژول امنیت کلید (HSM)
    </text>
    <text x="100" y="220" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.2" style={LTR_TEXT}>
      FIPS 140-3 · ML-KEM / ML-DSA
    </text>

    <rect x="24" y="238" width="152" height="36" rx="1.5" fill={PALETTE.layers.L3.fill} stroke={PALETTE.layers.L3.stroke} strokeWidth="1" />
    <text x="100" y="253" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="8" fontWeight="800" style={RTL_TEXT}>
      فایروال صنعتی و تله‌متری ZKP
    </text>
    <text x="100" y="266" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7" fontWeight="700" style={RTL_TEXT}>
      سهم بودجه: ۴,۶۰۰ م‌ت
    </text>

    {/* Diode TX->Core Connector */}
    <circle cx="186" cy="153" r="2.2" fill={PALETTE.layers.L2.stroke} />
    <line x1="188" y1="153" x2="205" y2="153" stroke={PALETTE.layers.L2.stroke} strokeWidth="2" markerEnd="url(#sep6-arrow-crimson)" />

    {/* Zone 2: Core Compute, Memory-Centric Graph & All-NVMe Storage (Center: x=208..490) */}
    <rect x="208" y="36" width="282" height="248" rx="2" fill={PALETTE.panelSubtle} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.2" />
    <rect x="208" y="36" width="282" height="20" rx="1.5" fill={PALETTE.layers.L1.stroke} />
    <text x="349" y="49.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" style={RTL_TEXT}>
      منطقه ۲: هسته پردازش، گراف و مخزن داده (CPX-01..03)
    </text>

    {/* Spine-Leaf 100GbE Fabric Bar */}
    <rect x="220" y="64" width="258" height="32" rx="2" fill={PALETTE.inkDarkCard} />
    <text x="349" y="78" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8.3" fontWeight="800" style={RTL_TEXT}>
      بزرگراه سوئیچینگ ۱۰۰GbE Spine-Leaf Clos (CPX-05)
    </text>
    <text x="349" y="90" textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="7" style={LTR_TEXT}>
      Dual-Homed RoCEv2 · EVPN-VXLAN · Micro-Segmentation mTLS
    </text>

    {/* Connectors from 100GbE bar down */}
    <circle cx="278" cy="96" r="2" fill={PALETTE.layers.L1.stroke} />
    <line x1="278" y1="98" x2="278" y2="112" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.7" markerEnd="url(#sep6-arrow-cobalt)" />
    <circle cx="420" cy="96" r="2" fill={PALETTE.layers.L6.stroke} />
    <line x1="420" y1="98" x2="420" y2="112" stroke={PALETTE.layers.L6.stroke} strokeWidth="1.7" markerEnd="url(#sep6-arrow-cyan)" />

    {/* CPX-01 GPU Cluster Card */}
    <rect x="220" y="114" width="124" height="94" rx="2" fill={PALETTE.layers.L6.fill} stroke={PALETTE.layers.L6.stroke} strokeWidth="1.25" />
    <rect x="220" y="114" width="124" height="3" fill={PALETTE.layers.L6.stroke} />
    <text x="282" y="130" textAnchor="middle" fill={PALETTE.layers.L6.stroke} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      کلاستر GPU (CPX-01)
    </text>
    <text x="282" y="144" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.4" fontWeight="700" style={LTR_TEXT}>
      2 × (8 × H100/A100 80G)
    </text>
    <text x="282" y="158" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.3" style={RTL_TEXT}>
      NVLink · ۱.۲۸TB HBM3
    </text>
    <text x="282" y="172" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.1" style={RTL_TEXT}>
      L3 LLM + L6 MARL/HJB
    </text>
    <rect x="232" y="183" width="100" height="17" rx="1.5" fill={PALETTE.layers.L6.stroke} />
    <text x="282" y="194.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.1" fontWeight="700" style={RTL_TEXT}>
      ۱۷,۰۰۰ م‌ت · ۱۶.۴kW
    </text>

    {/* CPX-02 Memory-Centric Cluster Card */}
    <rect x="354" y="114" width="124" height="94" rx="2" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.25" />
    <rect x="354" y="114" width="124" height="3" fill={PALETTE.layers.L4.stroke} />
    <text x="416" y="130" textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      ۶ سرور حافظه‌محور (CPX-02)
    </text>
    <text x="416" y="144" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.4" fontWeight="700" style={LTR_TEXT}>
      6 × 256GB ECC · 48 Cores
    </text>
    <text x="416" y="158" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.3" style={RTL_TEXT}>
      F0 Kafka/Flink + Neo4j
    </text>
    <text x="416" y="172" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.1" style={RTL_TEXT}>
      Milvus + Timescale + ES
    </text>
    <rect x="366" y="183" width="100" height="17" rx="1.5" fill={PALETTE.layers.L4.stroke} />
    <text x="416" y="194.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.1" fontWeight="700" style={RTL_TEXT}>
      ۸,۷۰۰ م‌ت · ۶.۶kW
    </text>

    {/* Horizontal NVMe Storage Bus (CPX-03) */}
    <rect x="220" y="218" width="258" height="56" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.inkDark} strokeWidth="1.2" />
    <rect x="220" y="218" width="258" height="3" fill={PALETTE.inkDarkCard} />
    <text x="349" y="234" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      مخزن تمام‌NVMe چندموتوره و دفتر WORM تغییرناپذیر (CPX-03)
    </text>
    <text x="349" y="249" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="6.9" style={RTL_TEXT}>
      ۴ گره NVMe RAID-6 + هش Merkle SHA-3 (MinIO WORM S3 · ظرفیت ۵۰۰TB+)
    </text>
    <text x="349" y="264" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="7.4" fontWeight="700" style={RTL_TEXT}>
      پهنای باند شبکه ذخیره: ۴۰۰Gbps · بودجه ۴,۴۰۰ م‌ت
    </text>

    {/* Core->Zone3 Faraday Connector */}
    <circle cx="490" cy="153" r="2.2" fill={PALETTE.layers.L7.stroke} />
    <line x1="492" y1="153" x2="509" y2="153" stroke={PALETTE.layers.L7.stroke} strokeWidth="2" markerEnd="url(#sep6-arrow-violet)" />

    {/* Zone 3: Sovereign Air-Gap L4 Rack & Command War Room (Right column: x=512..666) */}
    <rect x="512" y="36" width="154" height="248" rx="2" fill={PALETTE.layers.L7.fill} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.2" />
    <rect x="512" y="36" width="154" height="20" rx="1.5" fill={PALETTE.layers.L7.stroke} />
    <text x="589" y="49.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.4" fontWeight="800" style={RTL_TEXT}>
      منطقه ۳: فرماندهی و Air-Gap L4
    </text>

    <rect x="522" y="64" width="134" height="56" rx="1.5" fill={PALETTE.panelBg} stroke={PALETTE.layers.L7.stroke} strokeWidth="1" />
    <text x="589" y="80" textAnchor="middle" fill={PALETTE.layers.L7.stroke} fontSize="8.1" fontWeight="800" style={RTL_TEXT}>
      رک قفس فارادی TEMPEST
    </text>
    <text x="589" y="94" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.1" style={RTL_TEXT}>
      تضعیف RF ≥ ۸۰dB
    </text>
    <text x="589" y="108" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7" style={LTR_TEXT}>
      Signed Harbor · Air-Gap K8s
    </text>

    <rect x="522" y="128" width="134" height="68" rx="1.5" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkCopper} strokeWidth="0.9" />
    <text x="589" y="145" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="8.1" fontWeight="800" style={RTL_TEXT}>
      اتاق جنگ Mosaic C2
    </text>
    <text x="589" y="160" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="7.1" style={RTL_TEXT}>
      ۸ ایستگاه کاری رمزنگاری‌شده
    </text>
    <text x="589" y="174" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="7" style={LTR_TEXT}>
      KVM-over-Fiber · MFA Token
    </text>
    <text x="589" y="187" textAnchor="middle" fill={PALETTE.darkMint} fontSize="7" style={RTL_TEXT}>
      کنترل ۱۴ سلول C1–C14
    </text>

    <rect x="522" y="204" width="134" height="70" rx="1.5" fill={PALETTE.panelBg} stroke={PALETTE.layers.L5.stroke} strokeWidth="1" />
    <text x="589" y="220" textAnchor="middle" fill={PALETTE.layers.L5.stroke} fontSize="7.9" fontWeight="800" style={RTL_TEXT}>
      ممیزی صوری و دفتر شواهد
    </text>
    <text x="589" y="234" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.1" style={RTL_TEXT}>
      حل‌گر Z3/TLA+ دکترین
    </text>
    <text x="589" y="248" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.1" style={RTL_TEXT}>
      امضای دیجیتال فرمانده HITL
    </text>
    <text x="589" y="263" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="6.9" fontWeight="700" style={RTL_TEXT}>
      بودجه CPX-05: ۳,۳۰۰ م‌ت
    </text>
  </DiagramCanvas>
);

/**
 * شکل ۳۰: خط لوله استقرار آفلاین Signed Harbor و چرخه ممیزی Air-Gap DevSecOps
 */
export const AirGapCiCdPipelineDiagram: React.FC = () => (
  <DiagramCanvas height={186} showGrid ariaLabel="زنجیره استقرار آفلاین Air-Gap و Signed Harbor">
    <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.3" fontWeight="800" style={RTL_TEXT}>
      زنجیره استقرار آفلاین ۱۰۰٪ بومی بدون اینترنت (Offline CI/CD → Signed Harbor → Air-Gap Kubernetes)
    </text>

    {[
      { step: '۱. ساخت و تست محلی', sub: 'Git + 125 Test + Z3 Formal', bg: PALETTE.layers.L1.fill, c: PALETTE.layers.L1.stroke },
      { step: '۲. اسکن آسیب‌پذیری', sub: 'Trivy / SBOM / Zero CVE', bg: PALETTE.layers.L3.fill, c: PALETTE.layers.L3.stroke },
      { step: '۳. امضای پسا‌کوانتومی', sub: 'HSM FIPS · ML-DSA Sign', bg: PALETTE.layers.L2.fill, c: PALETTE.layers.L2.stroke },
      { step: '۴. رجیستری امضاشده', sub: 'Offline Harbor + Helm OCI', bg: PALETTE.layers.L5.fill, c: PALETTE.layers.L5.stroke },
      { step: '۵. استقرار ۶۹ ماژول', sub: 'Air-Gap K8s / K3s Edge', bg: PALETTE.inkDarkCard, c: PALETTE.darkTeal, dark: true },
    ].map((node, i) => {
      const x = 664 - (i + 1) * 125 - i * 8;
      return (
        <g key={node.step}>
          <rect x={x} y="35" width="123" height="58" rx="2" fill={node.bg} stroke={node.c} strokeWidth="1.3" />
          <rect x={x} y="35" width="123" height="3.5" fill={node.c} />
          <text x={x + 61.5} y="56" textAnchor="middle" fill={node.c} fontSize="8.3" fontWeight="800" style={RTL_TEXT}>
            {node.step}
          </text>
          <text x={x + 61.5} y="75" textAnchor="middle" fill={node.dark ? PALETTE.inkOnDark : PALETTE.inkDark} fontSize="7.2" style={LTR_TEXT}>
            {node.sub}
          </text>
          {i < 4 && (
            <g>
              <circle cx={x} cy="64" r="2" fill={node.c} />
              <line x1={x - 2} y1="64" x2={x - 7} y2="64" stroke={PALETTE.inkDark} strokeWidth="1.6" markerEnd="url(#sep6-arrow-navy)" />
            </g>
          )}
        </g>
      );
    })}

    {/* Bottom Policy Bar */}
    <rect x="16" y="106" width="648" height="68" rx="2" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} strokeWidth="1.1" />
    <rect x="660" y="106" width="4" height="68" fill={PALETTE.bronzeAccent} />
    <text x="648" y="125" textAnchor="start" fill={PALETTE.inkDark} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>
      اصول چهارگانه استقرار آفلاین در محیط طبقه‌بندی‌شده:
    </text>
    {[
      '۰ کیلوبایت ترافیک خروجی اینترنت در تمام لایه‌ها (تضمین Air-Gap)',
      'تأیید امضای رمزی Cosign/HSM پیش از اجرای هر پاد در Kubernetes',
      'نگهداری کاتالوگ DVC مدل‌ها و مخزن بسته‌های Python/PyTorch در Harbor داخلی',
      'امکان استقرار هم‌زمان در ۴ الگو: Full، Forward، Edge K3s و هسته ایزوله سطح ۴',
    ].map((txt, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      return (
        <text
          key={txt}
          x={col === 0 ? 648 : 326}
          y={143 + row * 16}
          textAnchor="start"
          fill={PALETTE.inkMuted}
          fontSize="7.7"
          style={RTL_TEXT}
        >
          • {txt}
        </text>
      );
    })}
  </DiagramCanvas>
);

/**
 * شکل ۳۱: معماری دو سایت Active–Active HA/DR و خودترمیم‌پذیری Mosaic C2
 */
export const HighAvailabilityDrTopologyDiagram: React.FC = () => (
  <DiagramCanvas height={186} showGrid ariaLabel="معماری دو سایت Active-Active HA/DR">
    <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.3" fontWeight="800" style={RTL_TEXT}>
      تداوم کسب‌وکار دو سایته (Active–Active DWDM) و خودترمیم‌شوندگی ۱۴ سلول زیر ۵ ثانیه
    </text>

    {/* Site A */}
    <rect x="444" y="34" width="218" height="104" rx="2" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.35" />
    <rect x="444" y="34" width="218" height="3.5" fill={PALETTE.layers.L1.stroke} />
    <text x="553" y="52" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="8.8" fontWeight="800" style={RTL_TEXT}>
      سایت اصلی ستاد (Site A — Active)
    </text>
    <text x="553" y="69" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.6" style={RTL_TEXT}>
      کلاستر اصلی Kafka / Neo4j Raft Leader
    </text>
    <text x="553" y="85" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.6" style={RTL_TEXT}>
      گره‌های GPU H100 + کنسول فرماندهی C1–C14
    </text>
    <rect x="466" y="99" width="174" height="25" rx="1.5" fill={PALETTE.layers.L1.stroke} />
    <text x="553" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" style={RTL_TEXT}>
      دسترس‌پذیری هدف: ۹۹.۹۹٪ (SLA L7)
    </text>

    {/* Site B */}
    <rect x="18" y="34" width="218" height="104" rx="2" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.35" />
    <rect x="18" y="34" width="218" height="3.5" fill={PALETTE.layers.L4.stroke} />
    <text x="127" y="52" textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="8.8" fontWeight="800" style={RTL_TEXT}>
      سایت پشتیبان بقا (Site B — Standby/Hot)
    </text>
    <text x="127" y="69" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.6" style={RTL_TEXT}>
      MirrorMaker 2 + کلاستر همگام Timescale
    </text>
    <text x="127" y="85" textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.6" style={RTL_TEXT}>
      MinIO Site Replication + گره دوقلوی جایگزین
    </text>
    <rect x="40" y="99" width="174" height="25" rx="1.5" fill={PALETTE.layers.L4.stroke} />
    <text x="127" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" style={RTL_TEXT}>
      انتقال کامل بار در کمتر از ۱۲۰ ثانیه
    </text>

    {/* Bidirectional Sync Link */}
    <rect x="252" y="45" width="176" height="82" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkTeal} strokeWidth="1.1" />
    <text x="340" y="65" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="8.3" fontWeight="800" style={RTL_TEXT}>
      لینک فیبر نوری دوگانه DWDM
    </text>
    <text x="340" y="81" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="7.4" style={LTR_TEXT}>
      IPSec + PQC ML-KEM-1024
    </text>
    <text x="340" y="98" textAnchor="middle" fill={PALETTE.darkMint} fontSize="7.8" fontWeight="700" style={RTL_TEXT}>
      RPO &lt; ۵ ثانیه · RTO &lt; ۱۲۰ ثانیه
    </text>
    <text x="340" y="114" textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="7.1" style={RTL_TEXT}>
      تاخیر بین‌سایتی زیر ۲ میلی‌ثانیه
    </text>

    <circle cx="444" cy="86" r="2.2" fill={PALETTE.layers.L1.stroke} />
    <line x1="442" y1="86" x2="430" y2="86" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.9" markerEnd="url(#sep6-arrow-cobalt)" />
    <circle cx="252" cy="86" r="2.2" fill={PALETTE.layers.L4.stroke} />
    <line x1="250" y1="86" x2="238" y2="86" stroke={PALETTE.layers.L4.stroke} strokeWidth="1.9" markerEnd="url(#sep6-arrow-emerald)" />

    {/* Bottom Mosaic C2 Self-healing bar */}
    <rect x="18" y="146" width="644" height="30" rx="2" fill={PALETTE.layers.L3.fill} stroke={PALETTE.layers.L3.stroke} strokeWidth="1.1" />
    <rect x="658" y="146" width="4" height="30" fill={PALETTE.layers.L3.stroke} />
    <text x="340" y="164.5" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="8" fontWeight="800" style={RTL_TEXT}>
      پروتکل خودترمیم‌شوندگی موتور M7-A: در صورت قطع اضطراری هر سلول (مثلاً C1 یا C3)، انتقال وظایف به سلول جایگزین C5/C6 زیر ۵ ثانیه انجام می‌شود
    </text>
  </DiagramCanvas>
);

/**
 * شکل ۳۲: بودجه تأخیر جریانی مسیر داغ (۳۴۰ms) و بهینه‌سازی سخت‌افزار با Mean-Field HJB PDE
 */
export const LatencyAndGpuOptimizationDiagram: React.FC = () => (
  <DiagramCanvas height={212} showGrid ariaLabel="بودجه تأخیر مسیر داغ و تقلیل سخت‌افزار GPU با HJB">
    {/* Right Half: Hot-Path Latency Budget */}
    <rect x="346" y="12" width="320" height="188" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.2" />
    <rect x="346" y="12" width="320" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="506" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.8" fontWeight="800" style={RTL_TEXT}>
      بودجه تأخیر مسیر داغ L1 تا L7 (مجموع ۳۴۰ms &lt; سقف ۵s)
    </text>

    {[
      { label: '۱. دیود + دروازه Envoy', ms: '18ms', w: 22, c: PALETTE.layers.L2.stroke },
      { label: '۲. بزرگراه Kafka + Flink', ms: '42ms', w: 42, c: PALETTE.layers.L1.stroke },
      { label: '۳. گراف Neo4j + بردار حالت', ms: '65ms', w: 64, c: PALETTE.layers.L4.stroke },
      { label: '۴. استنتاج علّی L3 + قید Z3', ms: '180ms', w: 118, c: PALETTE.layers.L3.stroke },
      { label: '۵. انتشار به کنسول Mosaic C2', ms: '35ms', w: 36, c: PALETTE.layers.L7.stroke },
    ].map((bar, idx) => {
      const y = 44 + idx * 24.5;
      return (
        <g key={bar.label}>
          <text x="654" y={y + 12} textAnchor="start" fill={PALETTE.inkDark} fontSize="7.6" fontWeight="700" style={RTL_TEXT}>
            {bar.label}
          </text>
          <rect x="364" y={y + 2} width="152" height="13" rx="1.5" fill={PALETTE.panelSubtle} />
          <rect x={516 - bar.w} y={y + 2} width={bar.w} height="13" rx="1.5" fill={bar.c} />
          <text x={511 - bar.w} y={y + 11.5} textAnchor="end" fill={bar.c} fontSize="7.3" fontWeight="800" style={LTR_TEXT}>
            {bar.ms}
          </text>
        </g>
      );
    })}

    <rect x="358" y="169" width="296" height="23" rx="1.5" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkMint} strokeWidth="0.9" />
    <text x="506" y="184" textAnchor="middle" fill={PALETTE.darkMint} fontSize="8" fontWeight="800" style={RTL_TEXT}>
      کل تأخیر زنجیره زنده: ۳۴۰ میلی‌ثانیه (۱۴× سریع‌تر از SLA ۵ ثانیه‌ای)
    </text>

    {/* Left Half: HJB Hardware Optimization */}
    <rect x="14" y="12" width="320" height="188" rx="2" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.2" />
    <rect x="14" y="12" width="320" height="22" rx="1.5" fill={PALETTE.layers.L1.stroke} />
    <text x="174" y="26.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.6" fontWeight="800" style={RTL_TEXT}>
      تقلیل سخت‌افزاری GPU با معادلات میدان–میانگین HJB PDE
    </text>

    {/* Before */}
    <rect x="28" y="42" width="292" height="44" rx="2" fill={PALETTE.layers.L2.fill} stroke={PALETTE.layers.L2.stroke} strokeWidth="1.1" />
    <rect x="316" y="42" width="4" height="44" fill={PALETTE.layers.L2.stroke} />
    <text x="308" y="59" textAnchor="start" fill={PALETTE.layers.L2.stroke} fontSize="8.1" fontWeight="800" style={RTL_TEXT}>
      مدل متعارف جفتی O(N²) عامل (بدون HJB PDE)
    </text>
    <text x="308" y="75" textAnchor="start" fill={PALETTE.inkMuted} fontSize="7.4" style={RTL_TEXT}>
      نیازمند ۶ تا ۸ گره GPU H100 (هزینه سرمایه‌ای ~۶۸,۰۰۰ م‌ت)
    </text>

    {/* Down arrow on left edge, label neatly right-aligned */}
    <line x1="56" y1="87" x2="56" y2="103" stroke={PALETTE.layers.L1.stroke} strokeWidth="2" markerEnd="url(#sep6-arrow-cobalt)" />
    <text x="308" y="99" textAnchor="start" fill={PALETTE.layers.L1.stroke} fontSize="7.3" fontWeight="800" style={RTL_TEXT}>
      تقلیل پیچیدگی جفتی O(N²) به توزیع چگالی مکانی–زمانی O(1)
    </text>

    {/* After */}
    <rect x="28" y="106" width="292" height="50" rx="2" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.25" />
    <rect x="316" y="106" width="4" height="50" fill={PALETTE.layers.L4.stroke} />
    <text x="308" y="123" textAnchor="start" fill={PALETTE.layers.L4.stroke} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      معماری بهینه‌شده کفیل (CPX-01 = ۲ گره ۸×GPU)
    </text>
    <text x="308" y="139" textAnchor="start" fill={PALETTE.inkDark} fontSize="7.4" style={RTL_TEXT}>
      شبیه‌سازی ۱۰۰ میلیون عامل با دقت MAPE زیر ۱۸٪ در ۱۷,۰۰۰ م‌ت
    </text>

    <rect x="28" y="166" width="292" height="25" rx="1.5" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkCopper} strokeWidth="0.9" />
    <text x="174" y="182" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="8" fontWeight="800" style={RTL_TEXT}>
      صرفه‌جویی مستقیم سخت‌افزاری: حدود ۳۰,۰۰۰ م‌ت کاهش CAPEX GPU
    </text>
  </DiagramCanvas>
);
