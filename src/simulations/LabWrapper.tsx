import React, { useState } from 'react';
import { BookOpen, HelpCircle, RotateCcw } from 'lucide-react';
import type { SimulationMeta } from '../types/chemistry';

interface LabWrapperProps {
  meta: SimulationMeta;
  onReset: () => void;
  onOpenLesson: (lessonId: string) => void;
  footerNote?: string;
  children: React.ReactNode;
}

export const LabWrapper: React.FC<LabWrapperProps> = ({
  meta,
  onReset,
  onOpenLesson,
  footerNote,
  children,
}) => {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <section className="lab-shell" aria-label={meta.title}>
      <div className="lab-topbar">
        <div className="lab-topbar-title">
          <span className={`grade-badge grade-badge-${meta.grade}`}>{meta.lessonRef}</span>
          <h2>{meta.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowGuide((v) => !v)}
          >
            <HelpCircle size={15} />
            {showGuide ? 'Ẩn hướng dẫn' : 'Hướng dẫn thí nghiệm'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onOpenLesson(meta.lessonId)}
          >
            <BookOpen size={15} />
            Xem bài học
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
            <RotateCcw size={15} />
            Đặt lại
          </button>
        </div>
      </div>

      {showGuide && (
        <div
          style={{
            padding: '14px 22px',
            background: '#f0fdfa',
            borderBottom: '1px solid #99f6e4',
            fontSize: '0.9rem',
          }}
        >
          <strong style={{ color: '#0f766e', display: 'block', marginBottom: 4 }}>
            Mục tiêu thí nghiệm: {meta.objective}
          </strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: 18, color: '#334155' }}>
            {meta.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {children}

      {footerNote && (
        <div className="lab-footer-note">
          <span>{footerNote}</span>
        </div>
      )}
    </section>
  );
};
