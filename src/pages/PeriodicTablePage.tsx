import React, { useState } from 'react';
import { ELEMENTS } from '../data/periodicTable';
import { computeBohrShells } from '../utils/chemistryEngine';

const CATEGORY_LABEL: Record<string, string> = {
  metal: 'Kim loại',
  nonmetal: 'Phi kim',
  noble: 'Khí hiếm',
  metalloid: 'Á kim',
};

export const PeriodicTablePage: React.FC = () => {
  const [selectedZ, setSelectedZ] = useState(6);
  const selected = ELEMENTS.find((e) => e.z === selectedZ) ?? ELEMENTS[0];
  const shells = selected.z <= 20 ? computeBohrShells(selected.z) : [];

  return (
    <div className="container">
      <div className="page-header">
        <h1>Bảng tuần hoàn &amp; Tra cứu Hóa trị THCS</h1>
        <p>
          20 nguyên tố hóa học đầu tiên cùng các nguyên tố kim loại/phi kim thường gặp trong KHTN 6–9 kèm tên chuẩn IUPAC,
          phiên âm, nguyên tử khối (amu) và hóa trị.
        </p>
      </div>

      {/* Selected Element Detail Card */}
      <div
        className="card"
        style={{
          padding: 24,
          marginBottom: 24,
          display: 'grid',
          gridTemplateColumns: 'minmax(150px, 190px) 1fr',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <div
          className={`ptable-cell cat-${selected.category}`}
          style={{ padding: 20, textAlign: 'center', cursor: 'default' }}
        >
          <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Z = {selected.z}
          </div>
          <div style={{ fontSize: '2.8rem', fontWeight: 800, lineHeight: 1.1 }}>{selected.symbol}</div>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 4 }}>{selected.name}</div>
          <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4 }}>
            {selected.atomicMass} amu
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            <span className="grade-badge grade-badge-7">{CATEGORY_LABEL[selected.category]}</span>
            <span className="grade-badge grade-badge-6">Chu kì {selected.period}</span>
            <span className="grade-badge grade-badge-8">Nhóm {selected.group}</span>
            <span className="grade-badge grade-badge-9">Hóa trị: {selected.valences.join(', ')}</span>
          </div>
          <p style={{ margin: '0 0 8px', fontSize: '0.95rem' }}>
            <strong>Phiên âm IUPAC:</strong> <span className="mono">/{selected.pronunciation}/</span>
          </p>
          {shells.length > 0 && (
            <p style={{ margin: '0 0 8px', fontSize: '0.95rem' }}>
              <strong>Cấu hình lớp vỏ electron:</strong>{' '}
              <span className="mono">({shells.join(', ')})</span> — {shells.length} lớp, {shells[shells.length - 1]} e lớp ngoài cùng.
            </p>
          )}
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            <strong>Vai trò &amp; Ứng dụng:</strong> {selected.commonRole}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14, fontSize: '0.85rem' }}>
        <span className="ptable-cell cat-metal" style={{ padding: '4px 10px', cursor: 'default' }}>Kim loại</span>
        <span className="ptable-cell cat-nonmetal" style={{ padding: '4px 10px', cursor: 'default' }}>Phi kim</span>
        <span className="ptable-cell cat-noble" style={{ padding: '4px 10px', cursor: 'default' }}>Khí hiếm</span>
        <span className="ptable-cell cat-metalloid" style={{ padding: '4px 10px', cursor: 'default' }}>Á kim</span>
      </div>

      {/* Element Tiles Grid */}
      <div className="ptable-grid">
        {ELEMENTS.map((el) => (
          <button
            key={el.z}
            type="button"
            className={`ptable-cell cat-${el.category} ${el.z === selectedZ ? 'selected' : ''}`}
            onClick={() => setSelectedZ(el.z)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="ptable-z">{el.z}</span>
              <span className="ptable-z">{el.atomicMass}</span>
            </div>
            <div className="ptable-sym">{el.symbol}</div>
            <div className="ptable-name">{el.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
