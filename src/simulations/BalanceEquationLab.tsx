import React, { useState } from 'react';
import { Award, CheckCircle2, Scale, Trophy } from 'lucide-react';
import { getSimulationById } from '../data/simulations';
import { checkEquationBalance, type EquationChallenge } from '../utils/chemistryEngine';
import { LabWrapper } from './LabWrapper';

const CHALLENGES: EquationChallenge[] = [
  {
    id: 'eq-h2o',
    grade: 8,
    title: 'Tổng hợp nước (H₂ + O₂)',
    reactants: [
      { formula: 'H₂', atoms: { H: 2 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [{ formula: 'H₂O', atoms: { H: 2, O: 1 } }],
    solution: [2, 1, 2],
  },
  {
    id: 'eq-nh3',
    grade: 8,
    title: 'Tổng hợp Ammonia (N₂ + H₂)',
    reactants: [
      { formula: 'N₂', atoms: { N: 2 } },
      { formula: 'H₂', atoms: { H: 2 } },
    ],
    products: [{ formula: 'NH₃', atoms: { N: 1, H: 3 } }],
    solution: [1, 3, 2],
  },
  {
    id: 'eq-ch4',
    grade: 9,
    title: 'Đốt cháy khí Methane (CH₄)',
    reactants: [
      { formula: 'CH₄', atoms: { C: 1, H: 4 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [
      { formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    solution: [1, 2, 1, 2],
  },
  {
    id: 'eq-fe2o3',
    grade: 8,
    title: 'Sắt cháy trong Oxygen (Fe + O₂)',
    reactants: [
      { formula: 'Fe', atoms: { Fe: 1 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [{ formula: 'Fe₂O₃', atoms: { Fe: 2, O: 3 } }],
    solution: [4, 3, 2],
  },
  {
    id: 'eq-al-hcl',
    grade: 8,
    title: 'Nhôm tác dụng với Hydrochloric acid',
    reactants: [
      { formula: 'Al', atoms: { Al: 1 } },
      { formula: 'HCl', atoms: { H: 1, Cl: 1 } },
    ],
    products: [
      { formula: 'AlCl₃', atoms: { Al: 1, Cl: 3 } },
      { formula: 'H₂', atoms: { H: 2 } },
    ],
    solution: [2, 6, 2, 3],
  },
  {
    id: 'eq-c2h4',
    grade: 9,
    title: 'Đốt cháy khí Ethylene (C₂H₄)',
    reactants: [
      { formula: 'C₂H₄', atoms: { C: 2, H: 4 } },
      { formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [
      { formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    solution: [1, 3, 2, 2],
  },
  {
    id: 'eq-fe2o3-co',
    grade: 9,
    title: 'Khử Iron(III) oxide bằng CO',
    reactants: [
      { formula: 'Fe₂O₃', atoms: { Fe: 2, O: 3 } },
      { formula: 'CO', atoms: { C: 1, O: 1 } },
    ],
    products: [
      { formula: 'Fe', atoms: { Fe: 1 } },
      { formula: 'CO₂', atoms: { C: 1, O: 2 } },
    ],
    solution: [1, 3, 2, 3],
  },
];

const ATOM_COLORS: Record<string, string> = {
  H: '#60a5fa',
  O: '#ef4444',
  C: '#334155',
  N: '#2563eb',
  Fe: '#b45309',
  Al: '#64748b',
  Cl: '#16a34a',
};

interface Props {
  onOpenLesson: (lessonId: string) => void;
}

export const BalanceEquationLab: React.FC<Props> = ({ onOpenLesson }) => {
  const meta = getSimulationById('balance-equation')!;
  const [idx, setIdx] = useState(0);
  const [challengeMode, setChallengeMode] = useState(false);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const eq = CHALLENGES[idx];
  const totalTerms = eq.reactants.length + eq.products.length;
  const [coeffs, setCoeffs] = useState<number[]>(() => Array(totalTerms).fill(1));

  const check = checkEquationBalance(eq.reactants, eq.products, coeffs);

  const selectEquation = (newIdx: number) => {
    const nextEq = CHALLENGES[newIdx];
    setIdx(newIdx);
    setCoeffs(Array(nextEq.reactants.length + nextEq.products.length).fill(1));
  };

  const updateCoeff = (termIdx: number, delta: number) => {
    const next = [...coeffs];
    next[termIdx] = Math.max(1, Math.min(8, (next[termIdx] ?? 1) + delta));
    setCoeffs(next);
    const res = checkEquationBalance(eq.reactants, eq.products, next);
    if (res.isMinimal) {
      setSolvedIds((s) => (s.includes(eq.id) ? s : [...s, eq.id]));
    }
  };

  const handleReset = () => {
    setCoeffs(Array(eq.reactants.length + eq.products.length).fill(1));
  };

  const renderMoleculeGroup = (atoms: Record<string, number>, count: number) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginTop: 8 }}>
      {Array.from({ length: count }).map((_, mIdx) => (
        <div
          key={mIdx}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 2,
            padding: '4px 6px',
            borderRadius: 999,
            background: '#f1f5f9',
            border: '1px solid #cbd5e1',
          }}
        >
          {Object.entries(atoms).flatMap(([el, n]) =>
            Array.from({ length: n }).map((__, aIdx) => (
              <span
                key={`${el}-${aIdx}`}
                title={el}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: ATOM_COLORS[el] ?? '#475569',
                  color: '#fff',
                  fontSize: '0.58rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {el}
              </span>
            ))
          )}
        </div>
      ))}
    </div>
  );

  return (
    <LabWrapper
      meta={meta}
      onReset={handleReset}
      onOpenLesson={onOpenLesson}
      footerNote={
        check.isMinimal
          ? 'Tuyệt vời! Phương trình đã cân bằng chính xác với bộ hệ số nguyên tối giản.'
          : check.isBalanced
            ? 'Số nguyên tử hai vế đã bằng nhau, nhưng bộ hệ số chưa tối giản — hãy chia chung cho ước chung lớn nhất!'
            : 'Hãy điều chỉnh hệ số (− / +) sao cho số nguyên tử mỗi nguyên tố ở vế trái bằng vế phải.'
      }
    >
      <div className="lab-workspace-grid">
        <div className="lab-stage" style={{ alignItems: 'stretch', justifyContent: 'flex-start' }}>
          {/* Equation interactive strip */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--border-subtle)',
              borderRadius: 14,
              padding: '20px 16px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            {eq.reactants.map((term, i) => (
              <React.Fragment key={`r-${i}`}>
                {i > 0 && <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#64748b' }}>+</span>}
                <div style={{ textAlign: 'center', minWidth: 92 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => updateCoeff(i, -1)}
                      disabled={coeffs[i] <= 1}
                    >
                      −
                    </button>
                    <span
                      className="mono"
                      style={{
                        fontSize: '1.35rem',
                        fontWeight: 800,
                        color: 'var(--brand-primary)',
                        minWidth: 22,
                      }}
                    >
                      {coeffs[i]}
                    </span>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => updateCoeff(i, 1)}
                      disabled={coeffs[i] >= 8}
                    >
                      +
                    </button>
                  </div>
                  <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 6 }}>
                    {term.formula}
                  </div>
                  {renderMoleculeGroup(term.atoms, coeffs[i])}
                </div>
              </React.Fragment>
            ))}

            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', padding: '0 6px' }}>
              →
            </span>

            {eq.products.map((term, i) => {
              const tIdx = eq.reactants.length + i;
              return (
                <React.Fragment key={`p-${i}`}>
                  {i > 0 && <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#64748b' }}>+</span>}
                  <div style={{ textAlign: 'center', minWidth: 92 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => updateCoeff(tIdx, -1)}
                        disabled={coeffs[tIdx] <= 1}
                      >
                        −
                      </button>
                      <span
                        className="mono"
                        style={{
                          fontSize: '1.35rem',
                          fontWeight: 800,
                          color: 'var(--brand-teal)',
                          minWidth: 22,
                        }}
                      >
                        {coeffs[tIdx]}
                      </span>
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => updateCoeff(tIdx, 1)}
                        disabled={coeffs[tIdx] >= 8}
                      >
                        +
                      </button>
                    </div>
                    <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 6 }}>
                      {term.formula}
                    </div>
                    {renderMoleculeGroup(term.atoms, coeffs[tIdx])}
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Status Banner */}
          {check.isMinimal && (
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: 'var(--success-soft)',
                border: '1px solid #86efac',
                color: 'var(--success)',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={20} />
                Chính xác! Phương trình đã được cân bằng tối giản.
              </span>
              {idx < CHALLENGES.length - 1 && (
                <button
                  type="button"
                  className="btn btn-teal btn-sm"
                  onClick={() => selectEquation(idx + 1)}
                >
                  Phương trình tiếp theo →
                </button>
              )}
            </div>
          )}

          {/* Balance Scales per Element */}
          {!challengeMode && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${Math.min(3, check.elements.length)}, 1fr)`,
                gap: 12,
              }}
            >
              {check.elements.map((el) => {
                const l = check.leftCounts[el] ?? 0;
                const r = check.rightCounts[el] ?? 0;
                const diff = r - l;
                const angle = Math.max(-14, Math.min(14, diff * 4));
                const ok = l === r;
                return (
                  <div
                    key={el}
                    style={{
                      background: '#ffffff',
                      border: `1.5px solid ${ok ? '#86efac' : '#e2e8f0'}`,
                      borderRadius: 12,
                      padding: 12,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.92rem', marginBottom: 4 }}>
                      Nguyên tố <span className="mono">{el}</span>
                    </div>
                    <svg viewBox="0 0 140 68" width="140" height="68" style={{ margin: '0 auto' }}>
                      <polygon points="70,38 60,60 80,60" fill={ok ? '#15803d' : '#94a3b8'} />
                      <g transform={`rotate(${angle}, 70, 36)`}>
                        <line
                          x1="22"
                          y1="36"
                          x2="118"
                          y2="36"
                          stroke={ok ? '#15803d' : '#475569'}
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <circle cx="28" cy="24" r="11" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
                        <text x="28" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a">
                          {l}
                        </text>
                        <circle cx="112" cy="24" r="11" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
                        <text x="112" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#115e59">
                          {r}
                        </text>
                      </g>
                    </svg>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, color: ok ? 'var(--success)' : 'var(--text-muted)' }}>
                      {ok ? 'Đã cân bằng' : l > r ? 'Vế trái nhiều hơn' : 'Vế phải nhiều hơn'}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lab-controls">
          <div className="control-group">
            <div className="control-row">
              <h3 className="control-group-title" style={{ margin: 0 }}>
                Chế độ hiển thị
              </h3>
              <span className="status-badge done">
                <Trophy size={13} />
                {solvedIds.length}/{CHALLENGES.length}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              <button
                type="button"
                className={`tab-pill ${!challengeMode ? 'active' : ''}`}
                style={{ flex: 1, border: '1px solid var(--border-subtle)' }}
                onClick={() => setChallengeMode(false)}
              >
                <Scale size={14} style={{ display: 'inline', marginRight: 5 }} />
                Thực hành (Có cân)
              </button>
              <button
                type="button"
                className={`tab-pill ${challengeMode ? 'active' : ''}`}
                style={{ flex: 1, border: '1px solid var(--border-subtle)' }}
                onClick={() => setChallengeMode(true)}
              >
                <Award size={14} style={{ display: 'inline', marginRight: 5 }} />
                Thử thách (Ẩn cân)
              </button>
            </div>
          </div>

          <div className="control-group">
            <h3 className="control-group-title">Chọn phương trình hóa học</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {CHALLENGES.map((item, i) => {
                const done = solvedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`tab-pill ${idx === i ? 'active' : ''}`}
                    style={{
                      textAlign: 'left',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                    onClick={() => selectEquation(i)}
                  >
                    <span>
                      {i + 1}. {item.title}
                    </span>
                    {done && <CheckCircle2 size={15} />}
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
