import React, { useState } from 'react';
import {
  Atom,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Home,
  Menu,
  Table2,
  X,
} from 'lucide-react';
import type { AppRoute } from '../types/chemistry';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  completedCount: number;
  totalLessons: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  completedCount,
  totalLessons,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const navItems: Array<{ page: AppRoute['page']; label: string; icon: React.ReactNode }> = [
    { page: 'home', label: 'Trang chủ', icon: <Home size={16} /> },
    { page: 'lessons', label: 'Bài học', icon: <BookOpen size={16} /> },
    { page: 'labs', label: 'Thí nghiệm ảo', icon: <FlaskConical size={16} /> },
    { page: 'exercises', label: 'Bài tập', icon: <ClipboardCheck size={16} /> },
    { page: 'periodic-table', label: 'Bảng tuần hoàn', icon: <Table2 size={16} /> },
  ];

  const handleGo = (page: AppRoute['page']) => {
    setMobileOpen(false);
    onNavigate({ page } as AppRoute);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-link"
          onClick={() => handleGo('home')}
          aria-label="Về trang chủ KHTN ChemLab"
        >
          <span className="brand-mark">
            <Atom size={22} />
          </span>
          <span style={{ textAlign: 'left' }}>
            KHTN ChemLab
            <span className="brand-subtitle">Hóa học THCS • KNTT 6–9</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              className={`nav-btn ${route.page === item.page ? 'active' : ''}`}
              onClick={() => handleGo(item.page)}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-progress-chip" title="Tiến độ hoàn thành bài học">
          <span>
            {completedCount}/{totalLessons} bài
          </span>
          <div className="nav-progress-bar">
            <div className="nav-progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Điều hướng di động">
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              className={`nav-btn ${route.page === item.page ? 'active' : ''}`}
              onClick={() => handleGo(item.page)}
              style={{ width: '100%', justifyContent: 'flex-start' }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
