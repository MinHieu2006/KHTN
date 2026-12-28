import React from 'react';

export const Footer: React.FC = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div>
        <strong style={{ color: 'var(--text-primary)' }}>KHTN ChemLab</strong> — Nền tảng học Hóa học THCS bám sát SGK{' '}
        <em>Khoa học tự nhiên 6, 7, 8, 9 (Kết nối tri thức với cuộc sống – CT GDPT 2018)</em>.
      </div>
      <div>Phòng thí nghiệm mô phỏng HTML5/Canvas trực quan • Danh pháp chuẩn IUPAC</div>
    </div>
  </footer>
);
