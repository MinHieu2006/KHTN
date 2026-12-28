import React from 'react';
import {
  ArrowRight,
  Atom,
  Beaker,
  BookOpen,
  Droplets,
  Flame,
  FlaskConical,
  Scale,
  Thermometer,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { SIMULATIONS } from '../data/simulations';
import type { AppRoute, GradeLevel, LabId, UserProgress } from '../types/chemistry';

interface HomePageProps {
  progress: UserProgress;
  onNavigate: (route: AppRoute) => void;
}

const GRADE_CARDS: Array<{
  grade: GradeLevel;
  title: string;
  desc: string;
  color: string;
}> = [
  {
    grade: 6,
    title: 'KHTN Lớp 6',
    desc: 'Chất quanh ta, 3 thể rắn–lỏng–khí, Oxygen, không khí, hỗn hợp và các phương pháp tách chất.',
    color: 'var(--grade-6)',
  },
  {
    grade: 7,
    title: 'KHTN Lớp 7',
    desc: 'Cấu tạo nguyên tử, nguyên tố hóa học, bảng tuần hoàn, liên kết hóa học và quy tắc hóa trị.',
    color: 'var(--grade-7)',
  },
  {
    grade: 8,
    title: 'KHTN Lớp 8',
    desc: 'Mol & tỉ khối, nồng độ dung dịch, cân bằng PTHH, Acid, Base, thang pH, Oxide và Muối.',
    color: 'var(--grade-8)',
  },
  {
    grade: 9,
    title: 'KHTN Lớp 9',
    desc: 'Dãy hoạt động hóa học của kim loại, Hydrocarbon (Alkane, Alkene), Alcohol, Acetic acid & Carbohydrate.',
    color: 'var(--grade-9)',
  },
];

const LAB_ICONS: Record<LabId, React.ReactNode> = {
  'states-of-matter': <Thermometer size={22} />,
  'build-atom': <Atom size={22} />,
  'solution-concentration': <Beaker size={22} />,
  'balance-equation': <Scale size={22} />,
  'ph-scale': <Droplets size={22} />,
  'metal-reactivity': <Flame size={22} />,
};

export const HomePage: React.FC<HomePageProps> = ({ progress, onNavigate }) => {
  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-kicker">Chương trình GDPT 2018 • Kết nối tri thức</span>
            <h1>Học Hóa học THCS trực quan qua bài học &amp; thí nghiệm mô phỏng</h1>
            <p className="hero-desc">
              Khám phá trọn bộ kiến thức Hóa học trong sách Khoa học tự nhiên lớp 6, 7, 8, 9 chuẩn danh pháp IUPAC,
              luyện tập có giải thích chi tiết và tự tay thao tác trên 6 phòng thí nghiệm ảo tương tác kiểu PhET.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onNavigate({ page: 'labs', labId: 'states-of-matter' })}
              >
                <FlaskConical size={19} />
                Mở Phòng Thí Nghiệm Ảo
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => onNavigate({ page: 'lessons' })}
              >
                <BookOpen size={19} />
                Xem Bài học Lớp 6–9
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <span className="hero-stat-val">{LESSONS.length}</span>
                <span className="hero-stat-label">Bài học trọng tâm KNTT</span>
              </div>
              <div>
                <span className="hero-stat-val">{SIMULATIONS.length}</span>
                <span className="hero-stat-label">Thí nghiệm HTML5 kiểu PhET</span>
              </div>
              <div>
                <span className="hero-stat-val">{progress.completedLessons.length}/{LESSONS.length}</span>
                <span className="hero-stat-label">Bài bạn đã hoàn thành</span>
              </div>
            </div>
          </div>

          {/* Interactive Lab Preview Card */}
          <div className="hero-visual-card">
            <div className="hero-visual-header">
              <span>Mô phỏng trực quan tương tác</span>
              <span className="grade-badge grade-badge-8">HTML5 • 60fps</span>
            </div>
            <svg viewBox="0 0 420 270" width="100%" role="img" aria-label="Minh họa phòng thí nghiệm hóa học trực quan">
              <rect width="420" height="270" rx="14" fill="#f8fafc" />
              {/* Left: Mini Bohr Atom */}
              <g transform="translate(115, 135)">
                <circle r="68" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle r="38" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                <circle r="14" fill="#dc2626" />
                <text y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                  C
                </text>
                <circle cx="38" cy="0" r="5.5" fill="#2563eb" />
                <circle cx="-38" cy="0" r="5.5" fill="#2563eb" />
                <circle cx="0" cy="-68" r="5.5" fill="#2563eb" />
                <circle cx="68" cy="0" r="5.5" fill="#2563eb" />
                <circle cx="0" cy="68" r="5.5" fill="#2563eb" />
                <circle cx="-68" cy="0" r="5.5" fill="#2563eb" />
              </g>
              {/* Right: Mini Beaker + pH */}
              <g transform="translate(245, 55)">
                <rect x="18" y="64" width="104" height="92" rx="4" fill="rgba(13, 148, 136, 0.35)" />
                <path
                  d="M12 24 L18 32 V156 Q18 162 24 162 H116 Q122 162 122 156 V32 L128 24"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="52" cy="122" r="5" fill="#ffffff" opacity="0.85" />
                <circle cx="78" cy="96" r="4" fill="#ffffff" opacity="0.85" />
                <circle cx="64" cy="78" r="3" fill="#ffffff" opacity="0.85" />
                <rect x="26" y="176" width="88" height="24" rx="8" fill="#0f172a" />
                <text x="70" y="192" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700" fill="#38bdf8">
                  pH = 7.00
                </text>
              </g>
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, gap: 10 }}>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Chạy trực tiếp trên trình duyệt, không cần cài đặt.
              </span>
              <button
                type="button"
                className="btn btn-teal btn-sm"
                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                onClick={() => onNavigate({ page: 'labs', labId: 'build-atom' })}
              >
                Thử ngay <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Roadmap */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Lộ trình học Hóa KHTN theo 4 khối lớp</h2>
              <p className="section-sub">Chọn lớp của bạn để bắt đầu học lý thuyết chuẩn SGK Kết nối tri thức.</p>
            </div>
          </div>

          <div className="grade-grid">
            {GRADE_CARDS.map((item) => {
              const gradeLessons = LESSONS.filter((l) => l.grade === item.grade);
              const doneCount = gradeLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
              const pct = gradeLessons.length > 0 ? Math.round((doneCount / gradeLessons.length) * 100) : 0;

              return (
                <button
                  key={item.grade}
                  type="button"
                  className="card card-interactive grade-card"
                  onClick={() => onNavigate({ page: 'lessons', grade: item.grade })}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span className={`grade-badge grade-badge-${item.grade}`}>Lớp {item.grade}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {doneCount}/{gradeLessons.length} bài
                    </span>
                  </div>
                  <h3 className="grade-card-title">{item.title}</h3>
                  <p className="grade-card-desc">{item.desc}</p>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: item.color }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured PhET-style Labs */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Phòng thí nghiệm mô phỏng kiểu PhET</h2>
              <p className="section-sub">
                Tự tay kéo nhiệt độ, lắp nguyên tử, pha loãng dung dịch, cân bằng phương trình và thử phản ứng kim loại.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate({ page: 'labs' })}
            >
              Xem tất cả 6 thí nghiệm <ArrowRight size={15} />
            </button>
          </div>

          <div className="labs-grid">
            {SIMULATIONS.map((sim) => (
              <article key={sim.id} className="card card-interactive lab-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    className="lab-card-icon"
                    style={{
                      background: `${sim.accentColor}15`,
                      color: sim.accentColor,
                    }}
                  >
                    {LAB_ICONS[sim.id]}
                  </div>
                  <span className={`grade-badge grade-badge-${sim.grade}`}>{sim.lessonRef}</span>
                </div>
                <h3>{sim.title}</h3>
                <p>{sim.shortDesc}</p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => onNavigate({ page: 'labs', labId: sim.id })}
                >
                  Mở thí nghiệm <ArrowRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
