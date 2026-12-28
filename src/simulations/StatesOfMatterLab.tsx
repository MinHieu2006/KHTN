import React, { useEffect, useRef, useState } from 'react';
import { Flame, Pause, Play, Snowflake } from 'lucide-react';
import { getSimulationById } from '../data/simulations';
import { LabWrapper } from './LabWrapper';

type SubstanceKey = 'water' | 'oxygen' | 'neon';

interface SubstanceConfig {
  name: string;
  formula: string;
  meltC: number;
  boilC: number;
  minC: number;
  maxC: number;
  defaultC: number;
  color: string;
  stroke: string;
  isDiatomic?: boolean;
  isWater?: boolean;
}

const SUBSTANCES: Record<SubstanceKey, SubstanceConfig> = {
  water: {
    name: 'Nước',
    formula: 'H₂O',
    meltC: 0,
    boilC: 100,
    minC: -60,
    maxC: 180,
    defaultC: -25,
    color: '#2563eb',
    stroke: '#1e40af',
    isWater: true,
  },
  oxygen: {
    name: 'Oxygen',
    formula: 'O₂',
    meltC: -219,
    boilC: -183,
    minC: -250,
    maxC: -120,
    defaultC: -235,
    color: '#dc2626',
    stroke: '#991b1b',
    isDiatomic: true,
  },
  neon: {
    name: 'Neon',
    formula: 'Ne',
    meltC: -249,
    boilC: -246,
    minC: -268,
    maxC: -200,
    defaultC: -260,
    color: '#0d9488',
    stroke: '#115e59',
  },
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeX: number;
  homeY: number;
  angle: number;
  vAngle: number;
}

interface Props {
  onOpenLesson: (lessonId: string) => void;
}

export const StatesOfMatterLab: React.FC<Props> = ({ onOpenLesson }) => {
  const meta = getSimulationById('states-of-matter')!;
  const [substanceKey, setSubstanceKey] = useState<SubstanceKey>('water');
  const [tempC, setTempC] = useState<number>(SUBSTANCES.water.defaultC);
  const [useKelvin, setUseKelvin] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const stateRef = useRef({ substanceKey, tempC, isPlaying });
  stateRef.current = { substanceKey, tempC, isPlaying };

  const sub = SUBSTANCES[substanceKey];

  const getPhase = (t: number, cfg: SubstanceConfig): 'solid' | 'liquid' | 'gas' => {
    if (t < cfg.meltC) return 'solid';
    if (t < cfg.boilC) return 'liquid';
    return 'gas';
  };

  const phase = getPhase(tempC, sub);
  const phaseLabel =
    phase === 'solid'
      ? 'Thể Rắn'
      : phase === 'liquid'
        ? 'Thể Lỏng'
        : 'Thể Khí (Hơi)';

  const transitionHint = (() => {
    if (Math.abs(tempC - sub.meltC) <= 4) return 'Đang ở mốc Nóng chảy / Đông đặc!';
    if (Math.abs(tempC - sub.boilC) <= 4) return 'Đang ở mốc Sôi / Ngưng tụ!';
    if (phase === 'solid') return 'Các hạt xếp chặt theo mạng tinh thể và chỉ dao động quanh vị trí cân bằng.';
    if (phase === 'liquid') return 'Các hạt vẫn ở gần nhau nhưng trượt lên nhau tự do ở đáy bình.';
    return 'Các hạt tách xa nhau, chuyển động nhanh hỗn loạn và va chạm khắp thành bình.';
  })();

  const initParticles = () => {
    const list: Particle[] = [];
    const cols = 6;
    const rows = 5;
    const startX = 185;
    const startY = 235;
    const gap = 30;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hx = startX + c * gap + (r % 2 === 0 ? 0 : 8);
        const hy = startY + r * gap;
        list.push({
          x: hx,
          y: hy,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.5) * 1.6,
          homeX: hx,
          homeY: hy,
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() - 0.5) * 0.06,
        });
      }
    }
    particlesRef.current = list;
  };

  useEffect(() => {
    initParticles();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const boxLeft = 90;
    const boxRight = 470;
    const boxTop = 44;
    const boxBottom = 380;

    const render = () => {
      const { substanceKey: sk, tempC: tc, isPlaying: playing } = stateRef.current;
      const cfg = SUBSTANCES[sk];
      const curPhase = getPhase(tc, cfg);
      const normHeat = Math.max(0.05, (tc - cfg.minC) / (cfg.maxC - cfg.minC));

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background & Container chamber
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Chamber interior
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(boxLeft, boxTop, boxRight - boxLeft, boxBottom - boxTop, 12);
      ctx.fill();
      ctx.stroke();

      // Lid on top
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(boxLeft + 24, boxTop - 12, boxRight - boxLeft - 48, 12);

      // Heat / Cool visual indicator under container
      if (tc > cfg.boilC - 10) {
        const grad = ctx.createRadialGradient(280, boxBottom + 24, 4, 280, boxBottom + 24, 54);
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.85)');
        grad.addColorStop(0.6, 'rgba(249, 115, 22, 0.45)');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(210, boxBottom + 4, 140, 36);
      } else if (tc < cfg.meltC) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.fillRect(210, boxBottom + 6, 140, 22);
      }

      // Thermometer on left
      const thX = 44;
      const thTop = 64;
      const thH = 260;
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(thX - 8, thTop, 16, thH, 8);
      ctx.fill();
      ctx.stroke();

      const fillH = Math.max(12, normHeat * (thH - 12));
      ctx.fillStyle = curPhase === 'gas' ? '#ef4444' : curPhase === 'liquid' ? '#f59e0b' : '#2563eb';
      ctx.beginPath();
      ctx.roundRect(thX - 5, thTop + thH - fillH, 10, fillH, 5);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(thX, thTop + thH + 8, 14, 0, Math.PI * 2);
      ctx.fill();

      // Update & draw particles
      const pts = particlesRef.current;
      const radius = 10;

      if (playing) {
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          if (curPhase === 'solid') {
            const amp = 1.2 + normHeat * 4.5;
            p.x += (p.homeX - p.x) * 0.18 + (Math.random() - 0.5) * amp;
            p.y += (p.homeY - p.y) * 0.18 + (Math.random() - 0.5) * amp;
            p.angle += (Math.random() - 0.5) * 0.04;
          } else if (curPhase === 'liquid') {
            const speed = 1.2 + normHeat * 2.2;
            p.vx += (Math.random() - 0.5) * 0.35;
            p.vy += 0.18 + (Math.random() - 0.5) * 0.25; // gravity keeps liquid pooled
            const mag = Math.hypot(p.vx, p.vy) || 1;
            if (mag > speed) {
              p.vx = (p.vx / mag) * speed;
              p.vy = (p.vy / mag) * speed;
            }
            p.x += p.vx;
            p.y += p.vy;
            p.angle += p.vAngle;

            // Keep inside lower 55% of chamber
            const liquidCeiling = boxTop + 140;
            if (p.x < boxLeft + radius + 4) { p.x = boxLeft + radius + 4; p.vx *= -0.8; }
            if (p.x > boxRight - radius - 4) { p.x = boxRight - radius - 4; p.vx *= -0.8; }
            if (p.y > boxBottom - radius - 4) { p.y = boxBottom - radius - 4; p.vy *= -0.6; }
            if (p.y < liquidCeiling) { p.y = liquidCeiling; p.vy = Math.abs(p.vy) * 0.6; }
          } else {
            // Gas: high speed ballistic motion
            const targetSpeed = 3.0 + normHeat * 4.5;
            const curSpeed = Math.hypot(p.vx, p.vy) || 1;
            p.vx = (p.vx / curSpeed) * targetSpeed;
            p.vy = (p.vy / curSpeed) * targetSpeed;
            p.x += p.vx;
            p.y += p.vy;
            p.angle += p.vAngle * 2.5;

            if (p.x < boxLeft + radius + 4) { p.x = boxLeft + radius + 4; p.vx = Math.abs(p.vx); }
            if (p.x > boxRight - radius - 4) { p.x = boxRight - radius - 4; p.vx = -Math.abs(p.vx); }
            if (p.y < boxTop + radius + 4) { p.y = boxTop + radius + 4; p.vy = Math.abs(p.vy); }
            if (p.y > boxBottom - radius - 4) { p.y = boxBottom - radius - 4; p.vy = -Math.abs(p.vy); }
          }
        }

        // Gentle particle-particle separation in liquid phase
        if (curPhase === 'liquid') {
          for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
              const dx = pts[j].x - pts[i].x;
              const dy = pts[j].y - pts[i].y;
              const dist = Math.hypot(dx, dy);
              const minDist = radius * 2.2;
              if (dist > 0 && dist < minDist) {
                const push = (minDist - dist) * 0.22;
                const nx = dx / dist;
                const ny = dy / dist;
                pts[i].x -= nx * push;
                pts[i].y -= ny * push;
                pts[j].x += nx * push;
                pts[j].y += ny * push;
              }
            }
          }
        }
      }

      // Draw each particle
      for (const p of pts) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (cfg.isWater) {
          // O atom (red) + 2 H atoms (white/blue tint)
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#dbeafe';
          ctx.strokeStyle = '#1d4ed8';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(-6.5, 5.5, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(6.5, 5.5, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (cfg.isDiatomic) {
          ctx.fillStyle = cfg.color;
          ctx.strokeStyle = cfg.stroke;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(-5.5, 0, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(5.5, 0, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = cfg.color;
          ctx.strokeStyle = cfg.stroke;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // Phase pill inside canvas top-right
      ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
      ctx.beginPath();
      ctx.roundRect(boxRight - 132, boxTop + 10, 120, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        curPhase === 'solid' ? 'THỂ RẮN' : curPhase === 'liquid' ? 'THỂ LỎNG' : 'THỂ KHÍ',
        boxRight - 72,
        boxTop + 28
      );

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleSubstanceChange = (key: SubstanceKey) => {
    setSubstanceKey(key);
    setTempC(SUBSTANCES[key].defaultC);
  };

  const handleReset = () => {
    setSubstanceKey('water');
    setTempC(SUBSTANCES.water.defaultC);
    setUseKelvin(false);
    setIsPlaying(true);
    initParticles();
  };

  const displayTemp = useKelvin ? `${Math.round(tempC + 273)} K` : `${tempC} °C`;

  return (
    <LabWrapper
      meta={meta}
      onReset={handleReset}
      onOpenLesson={onOpenLesson}
      footerNote={`Quan sát hiện tại (${sub.name} – ${sub.formula}): ${transitionHint}`}
    >
      <div className="lab-workspace-grid">
        <div className="lab-stage">
          <canvas
            ref={canvasRef}
            width={520}
            height={420}
            className="lab-canvas"
            aria-label="Mô phỏng các hạt rắn lỏng khí"
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setIsPlaying((p) => !p)}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              {isPlaying ? 'Tạm dừng' : 'Tiếp tục'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setTempC(Math.max(sub.minC, sub.meltC - 20))}
            >
              Thể Rắn
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setTempC(Math.round((sub.meltC + sub.boilC) / 2))}
            >
              Thể Lỏng
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setTempC(Math.min(sub.maxC, sub.boilC + 25))}
            >
              Thể Khí
            </button>
          </div>
        </div>

        <div className="lab-controls">
          <div className="control-group">
            <h3 className="control-group-title">1. Chọn chất thí nghiệm</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(Object.keys(SUBSTANCES) as SubstanceKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`tab-pill ${substanceKey === key ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-subtle)' }}
                  onClick={() => handleSubstanceChange(key)}
                >
                  {SUBSTANCES[key].name} ({SUBSTANCES[key].formula})
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <div className="control-row">
              <h3 className="control-group-title" style={{ margin: 0 }}>
                2. Điều chỉnh nhiệt độ
              </h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm mono"
                onClick={() => setUseKelvin((v) => !v)}
              >
                Đơn vị: {useKelvin ? 'K' : '°C'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginTop: 8,
              }}
            >
              <Snowflake size={18} color="#0284c7" />
              <input
                type="range"
                className="slider"
                min={sub.minC}
                max={sub.maxC}
                value={tempC}
                onChange={(e) => setTempC(Number(e.target.value))}
                aria-label="Thanh trượt nhiệt độ"
              />
              <Flame size={18} color="#ea580c" />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                marginTop: 6,
              }}
            >
              <span>Làm lạnh ({sub.minC}°C)</span>
              <span>Đun nóng ({sub.maxC}°C)</span>
            </div>
          </div>

          <div className="readout-grid">
            <div className="readout-box">
              <span className="readout-label">Nhiệt độ hiện tại</span>
              <span className="readout-value">{displayTemp}</span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Trạng thái (Thể)</span>
              <span className="readout-value" style={{ fontSize: '0.98rem' }}>
                {phaseLabel}
              </span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Nhiệt độ nóng chảy</span>
              <span className="readout-value">{sub.meltC} °C</span>
            </div>
            <div className="readout-box">
              <span className="readout-label">Nhiệt độ sôi</span>
              <span className="readout-value">{sub.boilC} °C</span>
            </div>
          </div>
        </div>
      </div>
    </LabWrapper>
  );
};
