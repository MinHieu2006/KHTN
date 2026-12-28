import React, { useState } from 'react';
import { getSimulationById } from '../data/simulations';
import { ELEMENTS } from '../data/periodicTable';
import { analyzeAtom } from '../utils/chemistryEngine';
import { LabWrapper } from './LabWrapper';

interface Props {
  onOpenLesson: (lessonId: string) => void;
}

export const BuildAtomLab: React.FC<Props> = ({ onOpenLesson }) => {
  const meta = getSimulationById('build-atom')!;
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electrons, setElectrons] = useState(6);

  const atom = analyzeAtom(protons, neutrons, electrons);
  const first20 = ELEMENTS.filter((e) => e.z <= 20);

  const handleReset = () => {
    setProtons(6);
    setNeutrons(6);
    setElectrons(6);
  };

  // Compute clustered nucleus coordinates deterministically
  const nucleusParticles = (() => {
    const items: Array<{ type: 'p' | 'n'; x: number; y: number }> = [];
    const total = protons + neutrons;
    let pLeft = protons;
    let nLeft = neutrons;
    for (let i = 0; i < total; i++) {
      const type: 'p' | 'n' =
        (i % 2 === 0 && pLeft > 0) || nLeft === 0 ? 'p' : 'n';
      if (type === 'p') pLeft--;
      else nLeft--;

      const angle = i * 2.39996; // golden angle spiral
      const r = i === 0 ? 0 : Math.min(26, 6.5 * Math.sqrt(i));
      items.push({
        type,
        x: 220 + r * Math.cos(angle),
        y: 200 + r * Math.sin(angle),
      });
    }
    return items;
  })();

  const shellRadii = [58, 96, 134, 170];

  return (
    <LabWrapper
      meta={meta}
      onReset={handleReset}
      onOpenLesson={onOpenLesson}
      footerNote={
        atom.valid
          ? `Nguyên tử hiện tại: ${atom.name} (${atom.symbol}), số hiệu nguyên tử Z = ${atom.z}, số khối A = ${atom.massNumber}, cấu hình lớp vỏ: (${atom.shells.join(', ') || '0'}).`
          : 'Hãy thêm ít nhất 1 Proton vào hạt nhân để tạo thành nguyên tố hóa học.'
      }
    >
      <div className="lab-workspace-grid">
        <div className="lab-stage">
          <svg
            viewBox="0 0 440 400"
            className="lab-canvas"
            role="img"
            aria-label={`Mô hình nguyên tử ${atom.name}`}
          >
            <rect width="440" height="400" fill="#ffffff" />

            {/* Orbit rings */}
            {shellRadii.map((r, idx) => (
              <circle
                key={r}
                cx="220"
                cy="200"
                r={r}
                fill="none"
                stroke={idx < atom.shells.length ? '#94a3b8' : '#e2e8f0'}
                strokeWidth={idx < atom.shells.length ? 1.8 : 1}
                strokeDasharray={idx < atom.shells.length ? '5 4' : '2 4'}
              />
            ))}

            {/* Nucleus glow */}
            <circle cx="220" cy="200" r="32" fill="rgba(239, 68, 68, 0.08)" />

            {/* Nucleus protons & neutrons */}
            {nucleusParticles.map((item, idx) => (
              <circle
                key={idx}
                cx={item.x}
                cy={item.y}
                r="6.2"
                fill={item.type === 'p' ? '#dc2626' : '#64748b'}
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            ))}

            {/* Electrons on Bohr shells */}
            {atom.shells.map((count, sIdx) => {
              const r = shellRadii[sIdx];
              return Array.from({ length: count }).map((_, eIdx) => {
                const angle = (eIdx / count) * Math.PI * 2 - Math.PI / 2;
                const ex = 220 + r * Math.cos(angle);
                const ey = 200 + r * Math.sin(angle);
                return (
                  <g key={`${sIdx}-${eIdx}`}>
                    <circle
                      cx={ex}
                      cy={ey}
                      r="7"
                      fill="#2563eb"
                      stroke="#ffffff"
                      strokeWidth="1.8"
                    />
                    <text
                      x={ex}
                      y={ey + 3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      −
                    </text>
                  </g>
                );
              });
            })}

            {/* Legend */}
            <g transform="translate(16, 370)">
              <circle cx="8" cy="0" r="6" fill="#dc2626" />
              <text x="20" y="4" fontSize="12" fill="#334155" fontWeight="600">
                Proton (+)
              </text>
              <circle cx="108" cy="0" r="6" fill="#64748b" />
              <text x="120" y="4" fontSize="12" fill="#334155" fontWeight="600">
                Neutron (0)
              </text>
              <circle cx="220" cy="0" r="6" fill="#2563eb" />
              <text x="232" y="4" fontSize="12" fill="#334155" fontWeight="600">
                Electron (−)
              </text>
            </g>
          </svg>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => { setProtons(1); setNeutrons(0); setElectrons(1); }}
            >
              Hydrogen (H)
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => { setProtons(6); setNeutrons(6); setElectrons(6); }}
            >
              Carbon (C)
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => { setProtons(8); setNeutrons(8); setElectrons(8); }}
            >
              Oxygen (O)
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => { setProtons(11); setNeutrons(12); setElectrons(10); }}
            >
              Ion Na⁺
            </button>
          </div>
        </div>

        <div className="lab-controls">
          <div className="control-group">
            <h3 className="control-group-title">1. Lắp ráp hạt cơ bản</h3>

            <div className="control-row">
              <span style={{ fontWeight: 600, color: '#dc2626' }}>Proton (p⁺)</span>
              <div className="stepper-group">
                <button
                  type="button"
                  className="stepper-btn"
                  disabled={protons <= 1}
                  onClick={() => setProtons((v) => Math.max(1, v - 1))}
                >
                  −
                </button>
                <span className="mono" style={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>
                  {protons}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  disabled={protons >= 20}
                  onClick={() => setProtons((v) => Math.min(20, v + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="control-row">
              <span style={{ fontWeight: 600, color: '#475569' }}>Neutron (n⁰)</span>
              <div className="stepper-group">
                <button
                  type="button"
                  className="stepper-btn"
                  disabled={neutrons <= 0}
                  onClick={() => setNeutrons((v) => Math.max(0, v - 1))}
                >
                  −
                </button>
                <span className="mono" style={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>
                  {neutrons}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  disabled={neutrons >= 24}
                  onClick={() => setNeutrons((v) => Math.min(24, v + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="control-row">
              <span style={{ fontWeight: 600, color: '#2563eb' }}>Electron (e⁻)</span>
              <div className="stepper-group">
                <button
                  type="button"
                  className="stepper-btn"
                  disabled={electrons <= 0}
                  onClick={() => setElectrons((v) => Math.max(0, v - 1))}
                >
                  −
                </button>
                <span className="mono" style={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>
                  {electrons}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  disabled={electrons >= 20}
                  onClick={() => setElectrons((v) => Math.min(20, v + 1))}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="readout-grid">
            <div className="readout-box">
              <span className="readout-label">Nguyên tố (Z = {atom.z})</span>
              <span className="readout-value">
                {atom.symbol} — {atom.name}
              </span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Số khối (p + n)</span>
              <span className="readout-value">{atom.massNumber} amu</span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Điện tích</span>
              <span className="readout-value" style={{ fontSize: '0.94rem' }}>
                {atom.chargeLabel}
              </span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Độ bền hạt nhân</span>
              <span
                className="readout-value"
                style={{
                  fontSize: '0.92rem',
                  color: atom.stability === 'Bền' ? 'var(--success)' : 'var(--warning)',
                }}
              >
                {atom.stability}
              </span>
            </div>
          </div>

          <div className="control-group">
            <h3 className="control-group-title">2. Vị trí trên Bảng tuần hoàn (Z = 1–20)</h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(10, minmax(0, 1fr))',
                gap: 4,
              }}
            >
              {first20.map((el) => {
                const active = el.z === protons;
                return (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => {
                      setProtons(el.z);
                      setNeutrons(Math.round(el.atomicMass) - el.z);
                      setElectrons(el.z);
                    }}
                    title={`${el.z}. ${el.name}`}
                    style={{
                      padding: '5px 2px',
                      borderRadius: 6,
                      border: active ? '2px solid #1d4ed8' : '1px solid #cbd5e1',
                      background: active ? '#1d4ed8' : '#ffffff',
                      color: active ? '#ffffff' : '#0f172a',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                    }}
                  >
                    {el.symbol}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </LabWrapper>
  );
};
