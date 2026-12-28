import React, { useState } from 'react';
import { Droplets, FlaskConical } from 'lucide-react';
import { getSimulationById } from '../data/simulations';
import { calculateDilutedPh } from '../utils/chemistryEngine';
import { LabWrapper } from './LabWrapper';

interface PhSolution {
  id: string;
  name: string;
  formula: string;
  stockPh: number;
  baseColor: string;
}

const PH_SOLUTIONS: PhSolution[] = [
  { id: 'hcl', name: 'Acid HCl loãng', formula: 'HCl', stockPh: 1.0, baseColor: 'rgba(226, 232, 240, 0.45)' },
  { id: 'lemon', name: 'Nước cốt chanh', formula: 'Citric acid', stockPh: 2.2, baseColor: 'rgba(254, 240, 138, 0.55)' },
  { id: 'vinegar', name: 'Giấm ăn', formula: 'CH₃COOH', stockPh: 3.0, baseColor: 'rgba(254, 243, 199, 0.45)' },
  { id: 'milk', name: 'Sữa tươi', formula: 'pH ~6.5', stockPh: 6.5, baseColor: 'rgba(248, 250, 252, 0.92)' },
  { id: 'water', name: 'Nước tinh khiết', formula: 'H₂O', stockPh: 7.0, baseColor: 'rgba(186, 230, 253, 0.42)' },
  { id: 'soap', name: 'Nước xà phòng', formula: 'Base yếu', stockPh: 10.0, baseColor: 'rgba(207, 250, 254, 0.58)' },
  { id: 'limewater', name: 'Nước vôi trong', formula: 'Ca(OH)₂', stockPh: 12.4, baseColor: 'rgba(226, 232, 240, 0.5)' },
  { id: 'naoh', name: 'Dung dịch NaOH', formula: 'NaOH', stockPh: 13.5, baseColor: 'rgba(226, 232, 240, 0.45)' },
];

function getPhColor(ph: number): string {
  if (ph < 2) return '#dc2626';
  if (ph < 4) return '#ea580c';
  if (ph < 6) return '#d97706';
  if (ph < 6.7) return '#ca8a04';
  if (ph <= 7.3) return '#16a34a';
  if (ph < 9.5) return '#0d9488';
  if (ph < 11.5) return '#2563eb';
  return '#4338ca';
}

interface Props {
  onOpenLesson: (lessonId: string) => void;
}

export const PhScaleLab: React.FC<Props> = ({ onOpenLesson }) => {
  const meta = getSimulationById('ph-scale')!;
  const [selectedId, setSelectedId] = useState('vinegar');
  const [stockMl, setStockMl] = useState(250);
  const [waterMl, setWaterMl] = useState(0);
  const [dipLitmus, setDipLitmus] = useState(true);
  const [addPhenol, setAddPhenol] = useState(false);

  const sol = PH_SOLUTIONS.find((s) => s.id === selectedId) ?? PH_SOLUTIONS[0];
  const ph = calculateDilutedPh(sol.stockPh, stockMl, waterMl);
  const totalMl = stockMl + waterMl;
  const phColor = getPhColor(ph);

  const envLabel =
    ph < 6.8 ? 'Môi trường Acid (pH < 7)' : ph > 7.2 ? 'Môi trường Base / Kiềm (pH > 7)' : 'Môi trường Trung tính (pH ≈ 7)';

  const litmusColor = ph < 6.5 ? '#ef4444' : ph > 7.5 ? '#2563eb' : '#9333ea';
  const litmusText = ph < 6.5 ? 'Quỳ tím hóa ĐỎ' : ph > 7.5 ? 'Quỳ tím hóa XANH' : 'Quỳ tím KHÔNG đổi màu';

  const phenolPink = addPhenol && ph >= 8.2;
  const beakerLiquidFill = phenolPink ? 'rgba(236, 72, 153, 0.58)' : sol.baseColor;

  const liquidH = Math.min(200, Math.max(30, (totalMl / 1000) * 200));
  const liquidY = 315 - liquidH;

  const handleReset = () => {
    setSelectedId('vinegar');
    setStockMl(250);
    setWaterMl(0);
    setDipLitmus(true);
    setAddPhenol(false);
  };

  return (
    <LabWrapper
      meta={meta}
      onReset={handleReset}
      onOpenLesson={onOpenLesson}
      footerNote={`${sol.name} (${totalMl} mL) có pH = ${ph.toFixed(2)} — ${envLabel}. ${litmusText}${
        addPhenol ? (phenolPink ? '; Phenolphthalein hóa HỒNG.' : '; Phenolphthalein KHÔNG màu.') : '.'
      }`}
    >
      <div className="lab-workspace-grid">
        <div className="lab-stage">
          <svg
            viewBox="0 0 480 370"
            className="lab-canvas"
            role="img"
            aria-label="Mô phỏng thang pH và chất chỉ thị màu"
          >
            <rect width="480" height="370" fill="#ffffff" />

            {/* pH Rainbow Scale Bar at top */}
            <g transform="translate(24, 18)">
              {Array.from({ length: 15 }).map((_, i) => (
                <g key={i} transform={`translate(${i * 28.8}, 0)`}>
                  <rect width="28.8" height="22" fill={getPhColor(i)} rx={i === 0 || i === 14 ? 4 : 0} />
                  <text x="14.4" y="15" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">
                    {i}
                  </text>
                </g>
              ))}
              {/* Pointer triangle */}
              <polygon
                points={`${(ph / 14) * 432},25 ${(ph / 14) * 432 - 7},37 ${(ph / 14) * 432 + 7},37`}
                fill="#0f172a"
              />
            </g>

            {/* Beaker Liquid */}
            <rect x="130" y={liquidY} width="200" height={liquidH} fill={beakerLiquidFill} rx="4" />

            {/* Litmus paper strip dipped in beaker */}
            {dipLitmus && (
              <g>
                <rect x="255" y="102" width="18" height="200" rx="2" fill="#a855f7" stroke="#6b21a8" strokeWidth="1" />
                {/* Submerged lower part changes color */}
                {liquidY < 302 && (
                  <rect
                    x="255"
                    y={Math.max(102, liquidY)}
                    width="18"
                    height={302 - Math.max(102, liquidY)}
                    rx="2"
                    fill={litmusColor}
                  />
                )}
                <text x="264" y="95" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                  Quỳ tím
                </text>
              </g>
            )}

            {/* Digital pH Probe dipped on left */}
            <path d="M84 150 H176 V268" fill="none" stroke="#334155" strokeWidth="4" strokeLinejoin="round" />
            <rect x="170" y="245" width="12" height="34" rx="4" fill="#0f172a" />

            {/* Digital Meter Box */}
            <g transform="translate(18, 118)">
              <rect width="92" height="74" rx="10" fill="#0f172a" />
              <text x="46" y="20" textAnchor="middle" fontSize="10" fill="#94a3b8" fontWeight="700">
                MÁY ĐO pH
              </text>
              <text
                x="46"
                y="50"
                textAnchor="middle"
                fontSize="22"
                fontFamily="JetBrains Mono"
                fontWeight="800"
                fill={phColor}
              >
                {ph.toFixed(2)}
              </text>
              <text x="46" y="66" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
                {ph < 6.8 ? 'ACID' : ph > 7.2 ? 'BASE' : 'TRUNG TÍNH'}
              </text>
            </g>

            {/* Beaker outline */}
            <path
              d="M122 108 L130 116 V315 Q130 322 140 322 H320 Q330 322 330 315 V116 L338 108"
              fill="none"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Ion balance indicator on right */}
            <g transform="translate(352, 118)">
              <rect width="110" height="196" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="55" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                Tỉ lệ ion H⁺ / OH⁻
              </text>
              {/* H+ bar */}
              <rect
                x="22"
                y={160 - Math.max(12, ((14 - ph) / 14) * 115)}
                width="24"
                height={Math.max(12, ((14 - ph) / 14) * 115)}
                rx="4"
                fill="#ef4444"
              />
              <text x="34" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                H⁺
              </text>
              {/* OH- bar */}
              <rect
                x="64"
                y={160 - Math.max(12, (ph / 14) * 115)}
                width="24"
                height={Math.max(12, (ph / 14) * 115)}
                rx="4"
                fill="#2563eb"
              />
              <text x="76" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
                OH⁻
              </text>
            </g>

            <text x="230" y="348" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
              {sol.name} ({stockMl} mL) + Nước cất ({waterMl} mL) = {totalMl} mL
            </text>
          </svg>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-teal btn-sm"
              onClick={() => setWaterMl((w) => Math.min(750, w + 100))}
            >
              <Droplets size={15} />
              Pha loãng (+100 mL nước)
            </button>
            <button
              type="button"
              className={`btn btn-sm ${dipLitmus ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setDipLitmus((v) => !v)}
            >
              {dipLitmus ? 'Đang nhúng Quỳ tím' : 'Nhúng giấy Quỳ tím'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${addPhenol ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setAddPhenol((v) => !v)}
            >
              <FlaskConical size={15} />
              {addPhenol ? 'Đã nhỏ Phenolphthalein' : 'Nhỏ Phenolphthalein'}
            </button>
          </div>
        </div>

        <div className="lab-controls">
          <div className="control-group">
            <h3 className="control-group-title">1. Chọn dung dịch thử</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {PH_SOLUTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tab-pill ${selectedId === item.id ? 'active' : ''}`}
                  style={{
                    border: '1px solid var(--border-subtle)',
                    textAlign: 'left',
                    fontSize: '0.82rem',
                  }}
                  onClick={() => {
                    setSelectedId(item.id);
                    setWaterMl(0);
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <div className="control-row">
              <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>Thể tích dung dịch gốc</span>
              <span className="mono" style={{ fontWeight: 700 }}>{stockMl} mL</span>
            </div>
            <input
              type="range"
              className="slider"
              min={50}
              max={500}
              step={50}
              value={stockMl}
              onChange={(e) => setStockMl(Number(e.target.value))}
            />

            <div className="control-row" style={{ marginTop: 10 }}>
              <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>Nước cất pha loãng</span>
              <span className="mono" style={{ fontWeight: 700 }}>{waterMl} mL</span>
            </div>
            <input
              type="range"
              className="slider"
              min={0}
              max={750}
              step={50}
              value={waterMl}
              onChange={(e) => setWaterMl(Number(e.target.value))}
            />
          </div>

          <div className="readout-grid">
            <div className="readout-box">
              <span className="readout-label">Giá trị pH</span>
              <span className="readout-value" style={{ color: phColor }}>
                {ph.toFixed(2)}
              </span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Giấy quỳ tím</span>
              <span className="readout-value" style={{ fontSize: '0.88rem', color: litmusColor }}>
                {litmusText}
              </span>
            </div>
          </div>
        </div>
      </div>
    </LabWrapper>
  );
};
