import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/exercises';
import type { GradeLevel, UserProgress } from '../types/chemistry';

interface ExercisesPageProps {
  initialGrade?: GradeLevel;
  progress: UserProgress;
  onRecordScore: (quizKey: string, score: number, total: number) => void;
}

export const ExercisesPage: React.FC<ExercisesPageProps> = ({
  initialGrade,
  progress,
  onRecordScore,
}) => {
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>(initialGrade ?? 'all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (gradeFilter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.grade === gradeFilter);
  }, [gradeFilter]);

  const quizKey = `grade-${gradeFilter}`;
  const best = progress.quizBestScores[quizKey];

  const currentQ = questions[currentIdx];
  const chosenOption = currentQ ? answers[currentQ.id] : undefined;
  const hasAnswered = chosenOption !== undefined;

  const correctCount = questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleFilterChange = (g: GradeLevel | 'all') => {
    setGradeFilter(g);
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const handleSelectOption = (optIdx: number) => {
    if (!currentQ || hasAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setFinished(true);
      onRecordScore(quizKey, correctCount, questions.length);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Luyện tập &amp; Kiểm tra Hóa học KHTN 6–9</h1>
        <p>
          Chọn khối lớp để làm bài trắc nghiệm ôn tập. Mỗi câu trả lời đều có chấm điểm tức thì, giải thích chi tiết và tự
          động lưu điểm cao nhất trên trình duyệt.
        </p>
      </div>

      <div className="filter-bar">
        <div className="tab-group" role="tablist" aria-label="Chọn bộ đề theo lớp">
          {(['all', 6, 7, 8, 9] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              role="tab"
              aria-selected={gradeFilter === g}
              className={`tab-pill ${gradeFilter === g ? 'active' : ''}`}
              onClick={() => handleFilterChange(g)}
            >
              {g === 'all' ? 'Tổng hợp 6–9 (20 câu)' : `Đề KHTN Lớp ${g} (5 câu)`}
            </button>
          ))}
        </div>

        {best && (
          <div className="status-badge done" style={{ padding: '7px 14px', fontSize: '0.86rem' }}>
            <Award size={15} />
            Điểm cao nhất: {best.score}/{best.total}
          </div>
        )}
      </div>

      {finished ? (
        <div className="card quiz-card" style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--success-soft)',
              color: 'var(--success)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 14,
            }}
          >
            <Award size={32} />
          </div>
          <h2 style={{ margin: '0 0 8px' }}>Hoàn thành bài luyện tập!</h2>
          <p style={{ fontSize: '1.15rem', margin: '0 0 18px', color: 'var(--text-secondary)' }}>
            Bạn trả lời đúng{' '}
            <strong className="mono" style={{ color: 'var(--brand-primary)', fontSize: '1.35rem' }}>
              {correctCount}/{questions.length}
            </strong>{' '}
            câu ({Math.round((correctCount / questions.length) * 100)}%).
          </p>
          <button type="button" className="btn btn-primary" onClick={handleRetry}>
            <RotateCcw size={16} />
            Làm lại bộ đề này
          </button>
        </div>
      ) : (
        currentQ && (
          <div className="card quiz-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 10 }}>
              <span className={`grade-badge grade-badge-${currentQ.grade}`}>
                Câu {currentIdx + 1} / {questions.length} • KHTN {currentQ.grade}
              </span>
              <span className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Đúng: {correctCount}
              </span>
            </div>

            <div className="progress-track" style={{ marginBottom: 22 }}>
              <div
                className="progress-fill"
                style={{
                  width: `${((currentIdx + (hasAnswered ? 1 : 0)) / questions.length) * 100}%`,
                  background: 'var(--brand-primary)',
                }}
              />
            </div>

            <h2 style={{ margin: '0 0 8px', fontSize: '1.18rem', lineHeight: 1.45 }}>
              {currentQ.prompt}
            </h2>

            <div className="quiz-options">
              {currentQ.options.map((opt, idx) => {
                let cls = 'quiz-option-btn';
                if (hasAnswered) {
                  if (idx === currentQ.correctIndex) cls += ' correct';
                  else if (idx === chosenOption) cls += ' wrong';
                }
                const letter = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                  >
                    <span
                      className="mono"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        background: 'var(--bg-subtle)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {letter}
                    </span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {hasAnswered && idx === currentQ.correctIndex && <CheckCircle2 size={18} />}
                    {hasAnswered && idx === chosenOption && idx !== currentQ.correctIndex && <XCircle size={18} />}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="quiz-explanation">
                <strong>
                  {chosenOption === currentQ.correctIndex ? 'Chính xác! ' : 'Chưa chính xác. '}
                  Giải thích:
                </strong>{' '}
                {currentQ.explanation}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!hasAnswered}
                onClick={handleNext}
              >
                {currentIdx < questions.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả tổng kết'}
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
