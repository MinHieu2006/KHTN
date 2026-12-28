import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Search,
} from 'lucide-react';
import { LESSONS, getLessonById } from '../data/lessons';
import { getSimulationById } from '../data/simulations';
import type { AppRoute, GradeLevel, UserProgress } from '../types/chemistry';

interface LessonsPageProps {
  initialGrade?: GradeLevel;
  lessonId?: string;
  progress: UserProgress;
  onToggleComplete: (lessonId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const LessonsPage: React.FC<LessonsPageProps> = ({
  initialGrade,
  lessonId,
  progress,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'all'>(initialGrade ?? 'all');
  const [query, setQuery] = useState('');

  const activeLesson = lessonId ? getLessonById(lessonId) : undefined;

  const filteredLessons = useMemo(() => {
    return LESSONS.filter((lesson) => {
      if (selectedGrade !== 'all' && lesson.grade !== selectedGrade) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          lesson.title.toLowerCase().includes(q) ||
          lesson.summary.toLowerCase().includes(q) ||
          lesson.chapter.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedGrade, query]);

  if (activeLesson) {
    const sameGradeLessons = LESSONS.filter((l) => l.grade === activeLesson.grade);
    const isCompleted = progress.completedLessons.includes(activeLesson.id);
    const linkedSim = activeLesson.labId ? getSimulationById(activeLesson.labId) : undefined;

    return (
      <div className="container">
        <div className="lesson-detail-layout">
          <aside className="card lesson-sidebar">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ marginBottom: 14, paddingLeft: 4 }}
              onClick={() => onNavigate({ page: 'lessons', grade: activeLesson.grade })}
            >
              <ArrowLeft size={15} />
              Danh sách bài KHTN {activeLesson.grade}
            </button>
            <h3>KHTN Lớp {activeLesson.grade} • KNTT</h3>
            <ul className="lesson-toc-list">
              {sameGradeLessons.map((item) => {
                const done = progress.completedLessons.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`lesson-toc-btn ${item.id === activeLesson.id ? 'active' : ''}`}
                      onClick={() => onNavigate({ page: 'lessons', grade: item.grade, lessonId: item.id })}
                    >
                      <span>
                        {item.lessonNumber}: {item.title}
                      </span>
                      {done && <CheckCircle2 size={14} color="var(--success)" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <article className="card lesson-article">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className={`grade-badge grade-badge-${activeLesson.grade}`}>
                  KHTN {activeLesson.grade} • {activeLesson.lessonNumber}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {activeLesson.chapter}
                </span>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                <Clock size={14} /> {activeLesson.durationMin} phút đọc
              </span>
            </div>

            <h1>{activeLesson.title}</h1>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', marginTop: 0 }}>
              {activeLesson.summary}
            </p>

            {activeLesson.sections.map((sec, idx) => (
              <section key={idx} className="lesson-section">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} style={{ color: 'var(--text-secondary)' }}>
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.equations &&
                  sec.equations.map((eq, eIdx) => (
                    <div key={eIdx} className="equation-box">
                      {eq}
                    </div>
                  ))}
                {sec.highlight && (
                  <div className="callout-box">
                    <strong>{sec.highlight.title}</strong>
                    <span style={{ color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                      {sec.highlight.content}
                    </span>
                  </div>
                )}
              </section>
            ))}

            {/* Key Takeaways */}
            <section className="lesson-section">
              <h2>Ghi nhớ trọng tâm</h2>
              <ul>
                {activeLesson.keyTakeaways.map((item, i) => (
                  <li key={i} style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Linked Simulation CTA */}
            {linkedSim && (
              <div className="lab-banner-cta">
                <div>
                  <span className="grade-badge grade-badge-7" style={{ marginBottom: 6 }}>
                    Thí nghiệm ảo đi kèm bài học
                  </span>
                  <h3 style={{ margin: '4px 0', fontSize: '1.1rem' }}>{linkedSim.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {linkedSim.shortDesc}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() => onNavigate({ page: 'labs', labId: linkedSim.id })}
                >
                  <FlaskConical size={17} />
                  Thực hành thí nghiệm
                </button>
              </div>
            )}

            {/* Bottom Actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                marginTop: 28,
                paddingTop: 20,
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <button
                type="button"
                className={`btn ${isCompleted ? 'btn-teal' : 'btn-primary'}`}
                onClick={() => onToggleComplete(activeLesson.id)}
              >
                <CheckCircle2 size={17} />
                {isCompleted ? 'Đã hoàn thành bài học ✓' : 'Đánh dấu hoàn thành bài học'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate({ page: 'exercises', grade: activeLesson.grade })}
              >
                <ClipboardCheck size={17} />
                Làm bài tập KHTN {activeLesson.grade}
              </button>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Bài học Hóa học KHTN cấp 2 (KNTT)</h1>
        <p>
          Hệ thống lý thuyết trọng tâm mạch <strong>Chất và sự biến đổi của chất</strong> lớp 6, 7, 8, 9 bám sát bộ sách
          Kết nối tri thức với cuộc sống (CT GDPT 2018).
        </p>
      </div>

      <div className="filter-bar">
        <div className="tab-group" role="tablist" aria-label="Lọc theo khối lớp">
          {(['all', 6, 7, 8, 9] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              role="tab"
              aria-selected={selectedGrade === g}
              className={`tab-pill ${selectedGrade === g ? 'active' : ''}`}
              onClick={() => setSelectedGrade(g)}
            >
              {g === 'all' ? 'Tất cả (6–9)' : `KHTN Lớp ${g}`}
            </button>
          ))}
        </div>

        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="search"
            className="search-input"
            placeholder="Tìm bài học (vd: Acid, Nguyên tử, Alkene...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="lessons-grid">
        {filteredLessons.map((lesson) => {
          const done = progress.completedLessons.includes(lesson.id);
          return (
            <article key={lesson.id} className="card card-interactive lesson-card">
              <div className="lesson-card-top">
                <span className={`grade-badge grade-badge-${lesson.grade}`}>
                  KHTN {lesson.grade} • {lesson.lessonNumber}
                </span>
                {done ? (
                  <span className="status-badge done">
                    <CheckCircle2 size={13} /> Đã học
                  </span>
                ) : (
                  <span className="lesson-chapter">{lesson.chapter}</span>
                )}
              </div>

              <h3>{lesson.title}</h3>
              <p>{lesson.summary}</p>

              <div className="lesson-card-footer">
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate({ page: 'lessons', grade: lesson.grade, lessonId: lesson.id })}
                  >
                    Học ngay
                  </button>
                  {lesson.labId && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onNavigate({ page: 'labs', labId: lesson.labId })}
                    >
                      <FlaskConical size={14} /> Thí nghiệm
                    </button>
                  )}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {lesson.durationMin} phút
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
