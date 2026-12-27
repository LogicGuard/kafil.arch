import React from 'react';
import {
  AtlasDiagramSpec,
  LayerAccentKey,
} from '../engine/diagramAtlasData';
import {
  DiagramCanvas,
  PALETTE,
  RTL_TEXT,
} from './DiagramPrimitives';

const LAYER_ARROW_MAP: Record<LayerAccentKey, string> = {
  F0: 'url(#kafil-arrow-navy)',
  L1: 'url(#kafil-arrow-cobalt)',
  L2: 'url(#kafil-arrow-crimson)',
  L3: 'url(#kafil-arrow-amber)',
  L4: 'url(#kafil-arrow-emerald)',
  L5: 'url(#kafil-arrow-teal)',
  L6: 'url(#kafil-arrow-cyan)',
  L7: 'url(#kafil-arrow-violet)',
};

function sanitizeSvgText(input: string): string {
  return input.replace(/[<>]/g, ' ').replace(/\s+/g, ' ').trim();
}

function splitSvgLines(text: string, maxChars = 22, maxLines = 2): string[] {
  const clean = sanitizeSvgText(text);
  if (clean.length <= maxChars || maxLines === 1) {
    return [clean.length > maxChars + 5 ? `${clean.slice(0, maxChars + 3)}…` : clean];
  }
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = w;
      } else {
        lines.push(w.slice(0, maxChars));
        current = w.slice(maxChars);
      }
    }
  }
  if (current) {
    if (lines.length >= maxLines) {
      const tail = `${lines[maxLines - 1]} ${current}`.trim();
      lines[maxLines - 1] = tail.length > maxChars + 4 ? `${tail.slice(0, maxChars + 2)}…` : tail;
    } else {
      lines.push(current.length > maxChars + 4 ? `${current.slice(0, maxChars + 2)}…` : current);
    }
  }
  return lines.slice(0, maxLines);
}

const MultiLineSvgText: React.FC<{
  x: number;
  y: number;
  text: string;
  maxChars?: number;
  maxLines?: number;
  fontSize?: number;
  fontWeight?: number | string;
  fill?: string;
  lineHeight?: number;
  textAnchor?: 'middle' | 'start' | 'end';
}> = ({
  x,
  y,
  text,
  maxChars = 22,
  maxLines = 2,
  fontSize = 9,
  fontWeight = 700,
  fill = PALETTE.inkDark,
  lineHeight = 11.5,
  textAnchor = 'middle',
}) => {
  const lines = splitSvgLines(text, maxChars, maxLines);
  const startY = lines.length === 1 ? y + 3 : y - ((lines.length - 1) * lineHeight) / 2 + 3;
  return (
    <text
      x={x}
      y={startY}
      textAnchor={textAnchor}
      fill={fill}
      fontSize={fontSize}
      fontWeight={fontWeight}
      style={RTL_TEXT}
    >
      {lines.map((line, idx) => (
        <tspan key={idx} x={x} dy={idx === 0 ? 0 : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
};

/* Ultra-Detailed Master Deep Technical Blueprint for Flagship Diagrams (S1, S2, C1, C2, D1) */
const MasterDeepTechnicalSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  return (
    <>
      {/* CAD Telemetry Header Frame */}
      <rect x="8" y="6" width="324" height="20" rx="3" fill="#0B192C" />
      <text x="14" y="19" fill="#38BDF8" fontSize="7.2" fontFamily="monospace" fontWeight="800">SYS-MASTER: KAFIL-ENTERPRISE-MESH</text>
      <text x="326" y="19" fill="#34D399" fontSize="7.2" fontFamily="monospace" textAnchor="end" fontWeight="800">SEC: ZERO-TRUST · PQC</text>

      {/* Tier 1: Ingress & Gateway Enclave */}
      <rect x="14" y="32" width="312" height="34" rx="5" fill="#F8FAFC" stroke="#0E7490" strokeWidth="1.2" />
      <rect x="14" y="32" width="312" height="6" rx="2" fill="#0E7490" />
      <text x="20" y="49" fill="#0B192C" fontSize="7.5" fontFamily="monospace" fontWeight="800">INGRESS GATEWAY &amp; mTLS 1.3</text>
      <rect x="175" y="40" width="68" height="18" rx="3" fill="#0B192C" />
      <text x="209" y="52" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">Envoy Mesh</text>
      <rect x="249" y="40" width="70" height="18" rx="3" fill="#0B192C" />
      <text x="284" y="52" fill="#34D399" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">SPIFFE/SPIRE</text>

      {/* Data Flow Bus Downward */}
      <line x1="170" y1="66" x2="170" y2="78" stroke="#0E7490" strokeWidth="2" markerEnd="url(#kafil-arrow-navy)" />

      {/* Tier 2: Event Streaming Fabric F0 */}
      <rect x="14" y="80" width="312" height="42" rx="6" fill="#0B192C" stroke="#F59E0B" strokeWidth="1.6" />
      <text x="22" y="94" fill="#F59E0B" fontSize="7.5" fontFamily="monospace" fontWeight="800">COMMON DATA FABRIC F0 (Apache Kafka + Flink Cluster)</text>
      <rect x="22" y="100" width="90" height="18" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="0.8" />
      <text x="67" y="112" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">Topic: l1.raw</text>
      <rect x="120" y="100" width="92" height="18" rx="3" fill="#1E293B" stroke="#34D399" strokeWidth="0.8" />
      <text x="166" y="112" fill="#34D399" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">Schema Registry</text>
      <rect x="220" y="100" width="98" height="18" rx="3" fill="#1E293B" stroke="#F59E0B" strokeWidth="0.8" />
      <text x="269" y="112" fill="#F59E0B" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">Merkle SHA-3</text>

      <line x1="170" y1="122" x2="170" y2="134" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#kafil-arrow-navy)" />

      {/* Tier 3: Cognitive & Analytics Processing Core (L1-L6) */}
      <rect x="14" y="136" width="312" height="52" rx="6" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.4" />
      <text x="22" y="150" fill="#1D4ED8" fontSize="7.5" fontFamily="monospace" fontWeight="800">COGNITIVE ENGINE &amp; AI CLUSTER (L1–L6 Microservices)</text>
      <rect x="22" y="156" width="68" height="24" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1" />
      <MultiLineSvgText x={56} y={168} text="S-Fusion L2" maxChars={12} fontSize={7.5} fontWeight={800} />
      <rect x="96" y="156" width="70" height="24" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1" />
      <MultiLineSvgText x={131} y={168} text="KG-RAG L3" maxChars={12} fontSize={7.5} fontWeight={800} />
      <rect x="172" y="156" width="72" height="24" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1" />
      <MultiLineSvgText x={208} y={168} text="MCDM L4" maxChars={12} fontSize={7.5} fontWeight={800} />
      <rect x="250" y="156" width="68" height="24" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1" />
      <MultiLineSvgText x={284} y={168} text="Digital Twin" maxChars={12} fontSize={7.5} fontWeight={800} />

      <line x1="170" y1="188" x2="170" y2="200" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#kafil-arrow-navy)" />

      {/* Tier 4: Mosaic C2 Command & Doctrine Gate (L7) */}
      <rect x="14" y="202" width="312" height="42" rx="6" fill="#0B192C" stroke="#34D399" strokeWidth="1.6" />
      <text x="22" y="216" fill="#34D399" fontSize="7.5" fontFamily="monospace" fontWeight="800">MOSAIC C2 &amp; DOCTRINE GATE (Z3 SMT + 14 Cells C1–C14)</text>
      <rect x="22" y="222" width="140" height="16" rx="3" fill="#1E293B" stroke="#34D399" strokeWidth="0.8" />
      <text x="92" y="232" fill="#34D399" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">Z3 Theorem Prover Gate</text>
      <rect x="170" y="222" width="148" height="16" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="0.8" />
      <text x="244" y="232" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">HITL Cryptographic Signer</text>
    </>
  );
};

/* Standard Archetype Renderers (ContextHub, CapabilityMatrix, etc. as defined earlier) */
const ContextHubSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 6);
  const topItems = items.slice(0, 3);
  const botItems = items.slice(3, 6);

  return (
    <>
      <rect x="12" y="8" width="316" height="18" rx="3" fill="#0B192C" />
      <text x="20" y="20" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" fontWeight="700">SYS: KAFIL-CORE · mTLS 1.3</text>
      <text x="320" y="20" fill="#34D399" fontSize="7.5" fontFamily="monospace" textAnchor="end" fontWeight="700">LATENCY &lt; 12ms</text>

      {topItems.map((lbl, idx) => {
        const bx = 16 + idx * 104;
        return (
          <g key={`top-${idx}`}>
            <line x1={68 + idx * 104} y1="62" x2={68 + idx * 104} y2="34" stroke={layer.stroke} strokeWidth="1.5" strokeDasharray="2 2" />
            <rect x={bx} y="62" width="96" height="38" rx="6" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.2" />
            <rect x={bx} y="62" width="96" height="4" rx="2" fill={layer.accent} />
            <MultiLineSvgText x={bx + 48} y={83} text={lbl} maxChars={13} fontSize={8.2} fontWeight={700} />
          </g>
        );
      })}

      <rect x="35" y="108" width="270" height="56" rx="10" fill="#0B192C" stroke={layer.accent} strokeWidth="2" />
      <rect x="42" y="115" width="256" height="42" rx="6" fill="none" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.6" />
      <circle cx="58" cy="136" r="6" fill="#34D399" />
      <text x="58" y="139" fill="#0B192C" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="800">F0</text>
      <MultiLineSvgText x={170} y={136} text={spec.coreLabel} maxChars={26} fontSize={9.5} fontWeight={800} fill="#FFFFFF" />
      <text x="282" y="139" fill="#F59E0B" fontSize="7.5" fontFamily="monospace" textAnchor="end" fontWeight="700">QPS: 1M</text>

      {botItems.map((lbl, idx) => {
        const bx = 16 + idx * 104;
        return (
          <g key={`bot-${idx}`}>
            <line x1={68 + idx * 104} y1="164" x2={68 + idx * 104} y2="188" stroke={layer.stroke} strokeWidth="1.5" strokeDasharray="2 2" />
            <rect x={bx} y="168" width="96" height="38" rx="6" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.2" />
            <rect x={bx} y="168" width="96" height="4" rx="2" fill={layer.accent} />
            <MultiLineSvgText x={bx + 48} y={189} text={lbl} maxChars={13} fontSize={8.2} fontWeight={700} />
          </g>
        );
      })}
    </>
  );
};

const CapabilityMatrixSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 6);

  return (
    <>
      <rect x="12" y="8" width="316" height="22" rx="4" fill={layer.stroke} />
      <MultiLineSvgText x={170} y={19} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill="#FFFFFF" />

      {items.map((lbl, i) => {
        const r = Math.floor(i / 2);
        const c = i % 2;
        const bx = 16 + c * 156;
        const by = 36 + r * 56;
        return (
          <g key={i}>
            <rect x={bx} y={by} width="148" height="50" rx="6" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.2" />
            <rect x={bx} y={by} width="4.5" height="50" rx="2" fill={layer.accent} />
            <circle cx={bx + 16} cy={by + 25} r="9" fill={layer.fill} stroke={layer.stroke} strokeWidth="1" />
            <text x={bx + 16} y={by + 28} textAnchor="middle" fill={layer.stroke} fontSize="8.5" fontWeight="800">
              {i + 1}
            </text>
            <MultiLineSvgText x={bx + 85} y={by + 25} text={lbl} maxChars={18} fontSize={8.4} fontWeight={700} />
          </g>
        );
      })}
    </>
  );
};

const LayeredStackSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 5);

  return (
    <>
      <rect x="12" y="8" width="316" height="20" rx="4" fill="#0B192C" />
      <MultiLineSvgText x={170} y={18} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill="#FFFFFF" />

      {items.map((lbl, idx) => {
        const by = 33 + idx * 32;
        return (
          <g key={idx}>
            <rect x="12" y={by} width="316" height="28" rx="5" fill={idx % 2 === 0 ? PALETTE.panelBg : layer.fill} stroke={layer.stroke} strokeWidth="1.1" />
            <rect x="15" y={by + 4} width="22" height="20" rx="3" fill={layer.stroke} />
            <text x="26" y={by + 18} textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
              L{idx + 1}
            </text>
            <MultiLineSvgText x={175} y={by + 14} text={lbl} maxChars={34} maxLines={1} fontSize={8.6} fontWeight={700} />
          </g>
        );
      })}
    </>
  );
};

const FlowPipelineSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 4);
  const boxW = 72;
  const gap = 8;

  return (
    <>
      <rect x="12" y="8" width="316" height="20" rx="4" fill={layer.fill} stroke={layer.stroke} strokeWidth="1" />
      <MultiLineSvgText x={170} y={18} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill={layer.stroke} />

      {items.map((lbl, idx) => {
        const bx = 16 + idx * (boxW + gap);
        return (
          <g key={idx}>
            <rect x={bx} y="38" width={boxW} height="124" rx="8" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.3" />
            <rect x={bx} y="38" width={boxW} height="22" rx="6" fill={layer.stroke} />
            <text x={bx + boxW / 2} y="53" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
              STEP {idx + 1}
            </text>
            <MultiLineSvgText x={bx + boxW / 2} y={108} text={lbl} maxChars={11} maxLines={3} fontSize={8.2} fontWeight={700} lineHeight={11} />
            {idx < items.length - 1 && (
              <line x1={bx + boxW} y1="100" x2={bx + boxW + gap} y2="100" stroke={layer.accent} strokeWidth="2" markerEnd={LAYER_ARROW_MAP[spec.layerAccent]} />
            )}
          </g>
        );
      })}
    </>
  );
};

const SequenceLifelineSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const actors = spec.nodes.slice(0, 4);
  const colW = 316 / actors.length;

  return (
    <>
      <rect x="12" y="8" width="316" height="20" rx="4" fill="#0B192C" />
      <MultiLineSvgText x={170} y={18} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill="#FFFFFF" />

      {actors.map((lbl, idx) => {
        const cx = 12 + idx * colW + colW / 2;
        return (
          <g key={idx}>
            <rect x={cx - colW / 2 + 4} y="36" width={colW - 8} height="28" rx="4" fill={layer.fill} stroke={layer.stroke} strokeWidth="1.1" />
            <MultiLineSvgText x={cx} y={50} text={lbl} maxChars={10} maxLines={1} fontSize={8} fontWeight={700} />
            <line x1={cx} y1="64" x2={cx} y2="195" stroke={PALETTE.canvasBorder} strokeWidth="1" strokeDasharray="3 3" />
          </g>
        );
      })}

      {actors.slice(0, -1).map((_, idx) => {
        const x1 = 12 + idx * colW + colW / 2;
        const x2 = 12 + (idx + 1) * colW + colW / 2;
        const y = 85 + idx * 32;
        return (
          <g key={`msg-${idx}`}>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke={layer.stroke} strokeWidth="1.5" markerEnd={LAYER_ARROW_MAP[spec.layerAccent]} />
            <rect x={(x1 + x2) / 2 - 20} y={y - 12} width="40" height="12" rx="3" fill="#FFFFFF" stroke={layer.stroke} strokeWidth="0.8" />
            <text x={(x1 + x2) / 2} y={y - 4} textAnchor="middle" fill={layer.stroke} fontSize="7.5" fontFamily="monospace" fontWeight="800">
              RPC-{idx + 1}
            </text>
          </g>
        );
      })}
    </>
  );
};

const TopologyMeshSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 6);
  const coords = items.map((_, i) => {
    const angle = ((i / items.length) * Math.PI * 2) - Math.PI / 2;
    return {
      x: 170 + Math.cos(angle) * 115,
      y: 110 + Math.sin(angle) * 65,
    };
  });

  return (
    <>
      <rect x="12" y="8" width="316" height="20" rx="4" fill="#0B192C" />
      <MultiLineSvgText x={170} y={18} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill="#FFFFFF" />

      {coords.map((pt, i) => {
        const next = coords[(i + 1) % coords.length];
        return <line key={i} x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke={PALETTE.canvasBorder} strokeWidth="1.2" strokeDasharray="2 2" />;
      })}

      <rect x="110" y="86" width="120" height="48" rx="8" fill="#0B192C" stroke={layer.accent} strokeWidth="1.8" />
      <MultiLineSvgText x={170} y={110} text={spec.coreLabel} maxChars={16} fontSize={8.8} fontWeight={800} fill="#FFFFFF" />

      {items.map((lbl, i) => {
        const { x, y } = coords[i];
        return (
          <g key={i}>
            <rect x={x - 44} y={y - 14} width="88" height="28" rx="5" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.2" />
            <circle cx={x - 36} cy={y} r="3" fill={layer.accent} />
            <MultiLineSvgText x={x + 3} y={y} text={lbl} maxChars={12} fontSize={8} fontWeight={700} />
          </g>
        );
      })}
    </>
  );
};

const CycleLoopSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 4);
  const coords = items.map((_, i) => {
    const angle = ((i / items.length) * Math.PI * 2) - Math.PI / 2;
    return {
      x: 170 + Math.cos(angle) * 110,
      y: 110 + Math.sin(angle) * 60,
    };
  });

  return (
    <>
      <rect x="12" y="8" width="316" height="20" rx="4" fill={layer.fill} stroke={layer.stroke} strokeWidth="1" />
      <MultiLineSvgText x={170} y={18} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill={layer.stroke} />

      <ellipse cx="170" cy="110" rx="110" ry="60" fill="none" stroke={layer.stroke} strokeWidth="1.5" strokeDasharray="4 2" />

      {coords.map((pt, i) => {
        const next = coords[(i + 1) % coords.length];
        return (
          <line key={i} x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke={layer.accent} strokeWidth="2" markerEnd={LAYER_ARROW_MAP[spec.layerAccent]} />
        );
      })}

      {items.map((lbl, i) => {
        const { x, y } = coords[i];
        return (
          <g key={i}>
            <rect x={x - 44} y={y - 16} width="88" height="32" rx="6" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.2" />
            <MultiLineSvgText x={x} y={y} text={lbl} maxChars={12} fontSize={8.2} fontWeight={700} />
          </g>
        );
      })}
    </>
  );
};

const ClassSchemaSvg: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const layer = PALETTE.layers[spec.layerAccent];
  const items = spec.nodes.slice(0, 4);

  return (
    <>
      <rect x="12" y="8" width="316" height="20" rx="4" fill="#0B192C" />
      <MultiLineSvgText x={170} y={18} text={spec.coreLabel} maxChars={40} maxLines={1} fontSize={9} fontWeight={800} fill="#FFFFFF" />

      {items.map((lbl, i) => {
        const r = Math.floor(i / 2);
        const c = i % 2;
        const bx = 16 + c * 156;
        const by = 36 + r * 78;
        return (
          <g key={i}>
            <rect x={bx} y={by} width="148" height="72" rx="6" fill={PALETTE.panelBg} stroke={layer.stroke} strokeWidth="1.2" />
            <rect x={bx} y={by} width="148" height="22" rx="5" fill={layer.fill} stroke={layer.stroke} strokeWidth="0.8" />
            <MultiLineSvgText x={bx + 74} y={by + 11} text={`Entity #${i + 1}`} maxChars={18} maxLines={1} fontSize={8.5} fontWeight={800} fill={layer.stroke} />
            <MultiLineSvgText x={bx + 74} y={by + 47} text={lbl} maxChars={16} maxLines={2} fontSize={8.2} fontWeight={600} fill={PALETTE.inkMuted} />
          </g>
        );
      })}
    </>
  );
};

export const AtlasDiagramPlate: React.FC<{ spec: AtlasDiagramSpec }> = ({ spec }) => {
  const renderArchetype = () => {
    // If it's flagship diagram S1 or D1 or C2, render the ultra-detailed Master Deep Technical Blueprint
    if (spec.id === 'S1' || spec.id === 'D1' || spec.id === 'C2') {
      return <MasterDeepTechnicalSvg spec={spec} />;
    }

    switch (spec.archetype) {
      case 'context-hub':
        return <ContextHubSvg spec={spec} />;
      case 'capability-matrix':
        return <CapabilityMatrixSvg spec={spec} />;
      case 'layered-stack':
        return <LayeredStackSvg spec={spec} />;
      case 'flow-pipeline':
        return <FlowPipelineSvg spec={spec} />;
      case 'sequence-lifeline':
        return <SequenceLifelineSvg spec={spec} />;
      case 'topology-mesh':
        return <TopologyMeshSvg spec={spec} />;
      case 'cycle-loop':
        return <CycleLoopSvg spec={spec} />;
      case 'class-schema':
        return <ClassSchemaSvg spec={spec} />;
    }
  };

  const isMasterFlagship = spec.id === 'S1' || spec.id === 'D1' || spec.id === 'C2';

  return (
    <div
      data-diagram-id={spec.id}
      className="border border-slate-300 rounded-xl bg-white p-3.5 shadow-sm flex flex-col justify-between"
    >
      <div className="flex items-baseline justify-between gap-2 pb-2 mb-2 border-b border-slate-200">
        <div className="text-[9pt] font-black text-[#0B192C] leading-snug truncate">
          {spec.titleFa} {isMasterFlagship && <span className="text-[7.5pt] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 ml-1">★ FLAGSHIP MASTER SPEC</span>}
        </div>
        <span className="text-[7.8pt] font-mono font-bold text-[#1D4ED8] bg-sky-50 px-2 py-0.5 rounded border border-sky-200 shrink-0" dir="ltr">
          {spec.standard}
        </span>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-900/5">
        <DiagramCanvas width={340} height={isMasterFlagship ? 250 : 210} showGrid ariaLabel={spec.titleFa}>
          {renderArchetype()}
        </DiagramCanvas>
      </div>

      <div className="flex items-baseline justify-between gap-2 pt-2 mt-2 border-t border-slate-200 text-[7.8pt]">
        <span className="text-slate-700 truncate font-medium">{spec.flowNote}</span>
        <span className="font-mono font-bold text-[#B45309] bg-amber-50 px-2 py-0.5 rounded border border-amber-200 shrink-0">{spec.metricTag}</span>
      </div>
    </div>
  );
};
