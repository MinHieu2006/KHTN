import React, { useEffect } from 'react';
import { SIMULATIONS } from '../data/simulations';
import { BalanceEquationLab } from '../simulations/BalanceEquationLab';
import { BuildAtomLab } from '../simulations/BuildAtomLab';
import { MetalReactivityLab } from '../simulations/MetalReactivityLab';
import { PhScaleLab } from '../simulations/PhScaleLab';
import { SolutionConcentrationLab } from '../simulations/SolutionConcentrationLab';
import { StatesOfMatterLab } from '../simulations/StatesOfMatterLab';
import type { AppRoute, LabId } from '../types/chemistry';

interface LabsPageProps {
  activeLabId?: LabId;
  onSelectLab: (labId: LabId) => void;
  onMarkLabVisited: (labId: LabId) => void;
  onNavigate: (route: AppRoute) => void;
}

export const LabsPage: React.FC<LabsPageProps> = ({
  activeLabId,
  onSelectLab,
  onMarkLabVisited,
  onNavigate,
}) => {
  const currentId: LabId = activeLabId ?? 'states-of-matter';

  useEffect(() => {
    onMarkLabVisited(currentId);
  }, [currentId, onMarkLabVisited]);

  const handleOpenLesson = (lessonId: string) => {
    onNavigate({ page: 'lessons', lessonId });
  };

  const renderLab = () => {
    switch (currentId) {
      case 'states-of-matter':
        return <StatesOfMatterLab onOpenLesson={handleOpenLesson} />;
      case 'build-atom':
        return <BuildAtomLab onOpenLesson={handleOpenLesson} />;
      case 'solution-concentration':
        return <SolutionConcentrationLab onOpenLesson={handleOpenLesson} />;
      case 'balance-equation':
        return <BalanceEquationLab onOpenLesson={handleOpenLesson} />;
      case 'ph-scale':
        return <PhScaleLab onOpenLesson={handleOpenLesson} />;
      case 'metal-reactivity':
        return <MetalReactivityLab onOpenLesson={handleOpenLesson} />;
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Phòng Thí Nghiệm Hóa Học Ảo (Mô phỏng kiểu PhET)</h1>
        <p>
          Chọn một trong 6 thí nghiệm tương tác dưới đây để thao tác trực tiếp, quan sát hiện tượng vi mô và kiểm chứng
          quy luật hóa học KHTN 6–9.
        </p>
      </div>

      {/* Quick lab switcher tabs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
          gap: 10,
          marginBottom: 22,
        }}
      >
        {SIMULATIONS.map((sim) => {
          const active = sim.id === currentId;
          return (
            <button
              key={sim.id}
              type="button"
              onClick={() => onSelectLab(sim.id)}
              className="card"
              style={{
                padding: '12px 14px',
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: active ? 'var(--brand-primary)' : 'var(--border-subtle)',
                background: active ? 'var(--brand-primary-soft)' : 'var(--bg-surface)',
                boxShadow: active ? '0 0 0 2px rgba(29,78,216,0.14)' : 'var(--shadow-xs)',
              }}
            >
              <span className={`grade-badge grade-badge-${sim.grade}`} style={{ marginBottom: 6 }}>
                {sim.lessonRef}
              </span>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  color: active ? 'var(--brand-primary)' : 'var(--text-primary)',
                  lineHeight: 1.3,
                }}
              >
                {sim.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Interactive Simulation */}
      {renderLab()}
    </div>
  );
};
