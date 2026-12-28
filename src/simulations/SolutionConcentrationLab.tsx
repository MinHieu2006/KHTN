import React, { useState } from 'react';
import { Droplets, Plus, Sparkles } from 'lucide-react';
import { getSimulationById } from '../data/simulations';
import { calculateSolutionMetrics } from '../utils/chemistryEngine';
import { LabWrapper } from './LabWrapper';

type SoluteKey = 'cuso4' | 'kmno4' | 'k2cr2o7' | 'nacl';

interface SoluteConfig {
  name: string;
  formula: string;
  molarMass: number;
  maxSolubility: number; // mol/L
  rgb: [number, number, number];
}

const SOLUTES: Record<SoluteKey, SoluteConfig> = {
  cuso4: {
    name: 'Copper(II) sulfate',
    formula: 'CuSO₄',
    molarMass: 160,
    maxSolubility: 1.4,
    rgb: [29, 130, 232],
  },
  kmno4: {
    name: 'Potassium permanganate',
    formula: 'KMnO₄',
    molarMass: 158,
    maxSolubility: 0.48,
    rgb: [147, 23, 147],
  },
  k2cr2o7: {
    name: 'Potassium dichromate',
    formula: 'K₂Cr₂O₇',
    molarMass: 294,
    maxSolubility: 0.52,
    rgb: [234, 88, 12],
  },
  nacl: {
    name: 'Sodium chloride (Muối ăn)',
    formula: 'NaCl',
    molarMass: 58.5,
    maxSolubility: 5.4,
    rgb: [148, 163, 184],
  },
};

interface Props {
  onOpenLesson: (lessonId: string) => void;
}

export const SolutionConcentrationLab: React.FC<Props> = ({ onOpenLesson }) => {
  const meta = getSimulationById('solution-concentration')!;
  const [soluteKey, setSoluteKey] = useState<SoluteKey>('cuso4');
  const [moles, setMoles] = useState(0.4);
  const [volumeL, setVolumeL] = useState(0.5);

  const solute = SOLUTES[soluteKey];
  const metrics = calculateSolutionMetrics(moles, volumeL, solute.molarMass, solute.maxSolubility);

  const colorRatio = Math.min(1, metrics.molarity / solute.maxSolubility);
  const alpha = soluteKey === 'nacl' ? 0.14 + colorRatio * 0.12 : 0.08 + colorRatio * 0.78;
  const liquidColor = `rgba(${solute.rgb[0]}, ${solute.rgb[1]}, ${solute.rgb[2]}, ${alpha.toFixed(2)})`;

  // Beaker geometry
  const liquidMaxH = 220;
  const liquidH = Math.max(16, (volumeL / 1.0) * liquidMaxH);
  const liquidY = 330 - liquidH;

  const handleReset = () => {
    setSoluteKey('cuso4');
    setMoles(0.4);
    setVolumeL(0.5);
  };

  return (
    <LabWrapper
      meta={meta}
      onReset={handleReset}
      onOpenLesson={onOpenLesson}
      footerNote={
        metrics.isSaturated
          ? `Dung dịch ${solute.formula} đã BÃO HÒA (đạt độ tan cực đại ${solute.maxSolubility} M). Có ${metrics.precipitateMoles.toFixed(2)} mol chất tan dư kết tinh ở đáy cốc!`
          : `Công thức: CM = n / V = ${metrics.dissolvedMoles.toFixed(2)} / ${volumeL.toFixed(2)} = ${metrics.molarity.toFixed(2)} mol/L.`
      }
    >
      <div className="lab-workspace-grid">
        <div className="lab-stage">
          <svg
            viewBox="0 0 460 380"
            className="lab-canvas"
            role="img"
            aria-label="Cốc thí nghiệm nồng độ dung dịch"
          >
            <rect width="460" height="380" fill="#ffffff" />

            {/* Water faucet top-left */}
            <path d="M20 55 H135 V85" fill="none" stroke="#64748b" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="122" y="82" width="26" height="10" rx="3" fill="#475569" />
            <text x="24" y="40" fontSize="12" fontWeight="700" fill="#475569">
              Vòi nước cất
            </text>

            {/* Beaker liquid */}
            <rect
              x="122"
              y={liquidY}
              width="216"
              height={liquidH}
              fill={liquidColor}
              rx="4"
            />

            {/* Liquid top meniscus */}
            <ellipse
              cx="230"
              cy={liquidY}
              rx="108"
              ry="7"
              fill={liquidColor}
              stroke="rgba(15,23,42,0.14)"
              strokeWidth="1"
            />

            {/* Precipitate crystals when saturated */}
            {metrics.isSaturated && (
              <g>
                {Array.from({ length: Math.min(28, Math.ceil(metrics.precipitateMoles * 24)) }).map(
                  (_, idx) => {
                    const cx = 140 + ((idx * 37) % 180);
                    const cy = 324 - (idx % 3) * 5;
                    return (
                      <polygon
                        key={idx}
                        points={`${cx},${cy - 5} ${cx + 5},${cy} ${cx},${cy + 4} ${cx - 5},${cy}`}
                        fill={`rgb(${solute.rgb[0]}, ${solute.rgb[1]}, ${solute.rgb[2]})`}
                        stroke="#ffffff"
                        strokeWidth="0.8"
                      />
                    );
                  }
                )}
              </g>
            )}

            {/* Beaker glass outline */}
            <path
              d="M112 95 L120 105 V330 Q120 338 130 338 H330 Q340 338 340 330 V105 L348 95"
              fill="none"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Volume graduations */}
            {[0.2, 0.4, 0.6, 0.8, 1.0].map((v) => {
              const y = 330 - (v / 1.0) * liquidMaxH;
              return (
                <g key={v}>
                  <line x1="120" y1={y} x2="136" y2={y} stroke="#475569" strokeWidth="2" />
                  <text x="142" y={y + 4} fontSize="11" fontFamily="JetBrains Mono" fill="#475569">
                    {v.toFixed(1)} L
                  </text>
                </g>
              );
            })}

            {/* Digital concentration probe readout on right */}
            <g transform="translate(352, 145)">
              <rect width="94" height="72" rx="10" fill="#0f172a" />
              <text x="47" y="22" textAnchor="middle" fontSize="10" fill="#94a3b8" fontWeight="600">
                NỒNG ĐỘ MOL
              </text>
              <text
                x="47"
                y="48"
                textAnchor="middle"
                fontSize="18"
                fontFamily="JetBrains Mono"
                fontWeight="700"
                fill="#38bdf8"
              >
                {metrics.molarity.toFixed(2)} M
              </text>
              <text x="47" y="64" textAnchor="middle" fontSize="10" fill="#cbd5e1">
                C% = {metrics.massPercent.toFixed(1)}%
              </text>
            </g>

            {metrics.isSaturated && (
              <g transform="translate(150, 346)">
                <rect width="160" height="24" rx="12" fill="#fef2f2" stroke="#fca5a5" />
                <text x="80" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b91c1c">
                  DUNG DỊCH BÃO HÒA!
                </text>
              </g>
            )}
          </svg>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setMoles((m) => Math.min(4.0, Number((m + 0.15).toFixed(2))))}
            >
              <Plus size={15} />
              Rắc thêm 0,15 mol {solute.formula}
            </button>
            <button
              type="button"
              className="btn btn-teal btn-sm"
              onClick={() => setVolumeL((v) => Math.min(1.0, Number((v + 0.1).toFixed(2))))}
            >
              <Droplets size={15} />
              Thêm 0,1 L nước
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setVolumeL((v) => Math.max(0.2, Number((v - 0.1).toFixed(2))))}
            >
              <Sparkles size={15} />
              Bay hơi 0,1 L nước
            </button>
          </div>
        </div>

        <div className="lab-controls">
          <div className="control-group">
            <h3 className="control-group-title">1. Chọn chất tan</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(Object.keys(SOLUTES) as SoluteKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`tab-pill ${soluteKey === key ? 'active' : ''}`}
                  style={{
                    textAlign: 'left',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                  onClick={() => setSoluteKey(key)}
                >
                  <span>{SOLUTES[key].name}</span>
                  <span className="mono">{SOLUTES[key].formula}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <div className="control-row">
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Lượng chất tan (n)</span>
              <span className="mono" style={{ fontWeight: 700 }}>{moles.toFixed(2)} mol</span>
            </div>
            <input
              type="range"
              className="slider"
              min={0}
              max={3.0}
              step={0.05}
              value={moles}
              onChange={(e) => setMoles(Number(e.target.value))}
            />

            <div className="control-row" style={{ marginTop: 12 }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Thể tích dung dịch (V)</span>
              <span className="mono" style={{ fontWeight: 700 }}>{volumeL.toFixed(2)} L</span>
            </div>
            <input
              type="range"
              className="slider"
              min={0.2}
              max={1.0}
              step={0.05}
              value={volumeL}
              onChange={(e) => setVolumeL(Number(e.target.value))}
            />
          </div>

          <div className="readout-grid">
            <div className="readout-box">
              <span className="readout-label">Nồng độ mol (CM)</span>
              <span className="readout-value">{metrics.molarity.toFixed(2)} M</span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Nồng độ % (C%)</span>
              <span className="readout-value">{metrics.massPercent.toFixed(1)}%</span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Khối lượng tan</span>
              <span className="readout-value">
                {(metrics.dissolvedMoles * solute.molarMass).toFixed(1)} g
              </span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Độ tan cực đại</span>
              <span className="readout-value">{solute.maxSolubility} M</span>
            </div>
          </div>
        </div>
      </div>
    </LabWrapper>
  );
};
