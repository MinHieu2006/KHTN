import React, { useEffect, useRef, useState } from 'react';
import { FlaskConical, Play } from 'lucide-react';
import { getSimulationById } from '../data/simulations';
import {
  evaluateMetalReaction,
  type MetalKey,
  type ReagentKey,
} from '../utils/chemistryEngine';
import { LabWrapper } from './LabWrapper';

const METALS: Array<{ key: MetalKey; name: string; color: string }> = [
  { key: 'Na', name: 'Sodium (Na)', color: '#e2e8f0' },
  { key: 'Mg', name: 'Magnesium (Mg)', color: '#cbd5e1' },
  { key: 'Zn', name: 'Zinc (Zn)', color: '#94a3b8' },
  { key: 'Fe', name: 'Iron (Fe)', color: '#64748b' },
  { key: 'Cu', name: 'Copper (Cu)', color: '#c2410c' },
  { key: 'Ag', name: 'Silver (Ag)', color: '#f1f5f9' },
];

const REAGENTS: Array<{ key: ReagentKey; name: string; initialColor: string }> = [
  { key: 'H2O', name: 'Nước cất (H₂O)', initialColor: 'rgba(186, 230, 253, 0.35)' },
  { key: 'HCl', name: 'Dung dịch HCl', initialColor: 'rgba(226, 232, 240, 0.38)' },
  { key: 'CuSO4', name: 'Dung dịch CuSO₄', initialColor: 'rgba(37, 99, 235, 0.48)' },
  { key: 'AgNO3', name: 'Dung dịch AgNO₃', initialColor: 'rgba(226, 232, 240, 0.32)' },
];

const REACTIVITY_ORDER: MetalKey[] = ['Na', 'Mg', 'Zn', 'Fe', 'Cu', 'Ag'];

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
}

interface Props {
  onOpenLesson: (lessonId: string) => void;
}

export const MetalReactivityLab: React.FC<Props> = ({ onOpenLesson }) => {
  const meta = getSimulationById('metal-reactivity')!;
  const [metal, setMetal] = useState<MetalKey>('Fe');
  const [reagent, setReagent] = useState<ReagentKey>('CuSO4');
  const [dropped, setDropped] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);
  const bubblesRef = useRef<Bubble[]>([]);

  const outcome = evaluateMetalReaction(metal, reagent);
  const metalInfo = METALS.find((m) => m.key === metal)!;
  const reagentInfo = REAGENTS.find((r) => r.key === reagent)!;

  useEffect(() => {
    progressRef.current = 0;
    bubblesRef.current = [];
  }, [metal, reagent, dropped]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Wooden test tube rack base
      ctx.fillStyle = '#d97706';
      ctx.fillRect(110, 338, 260, 18);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(130, 175, 16, 163);
      ctx.fillRect(334, 175, 16, 163);
      ctx.fillRect(120, 170, 240, 14);

      // Test tube geometry
      const tubeX = 195;
      const tubeW = 90;
      const tubeTop = 78;
      const tubeBottom = 328;
      const liquidTop = 158;

      if (dropped && outcome.reacts) {
        progressRef.current = Math.min(1, progressRef.current + 0.006);
      }

      const p = progressRef.current;

      // Liquid inside test tube
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(tubeX, liquidTop);
      ctx.lineTo(tubeX, tubeBottom - 45);
      ctx.arc(tubeX + tubeW / 2, tubeBottom - 45, tubeW / 2, Math.PI, 0, true);
      ctx.lineTo(tubeX + tubeW, liquidTop);
      ctx.closePath();
      ctx.fillStyle = p > 0.35 ? outcome.finalSolutionColor : reagentInfo.initialColor;
      ctx.fill();
      ctx.restore();

      // Metal strip / piece
      if (dropped) {
        const isSurfaceReaction = metal === 'Na' && outcome.reacts;
        if (isSurfaceReaction) {
          // Sodium sphere zipping on top of liquid surface
          const sx = tubeX + 45 + Math.sin(Date.now() * 0.015) * 26;
          const sy = liquidTop + 2;
          ctx.fillStyle = '#e2e8f0';
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(4, 11 * (1 - p * 0.55)), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Small orange spark
          ctx.fillStyle = 'rgba(249, 115, 22, 0.75)';
          ctx.beginPath();
          ctx.arc(sx, sy - 10, 5 + Math.random() * 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Submerged metal strip angled inside test tube
          ctx.save();
          ctx.translate(tubeX + 45, 250);
          ctx.rotate(-0.18);
          const shrink = outcome.gasProduced && outcome.reacts ? 1 - p * 0.35 : 1;
          ctx.fillStyle = metalInfo.color;
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(-10 * shrink, -56, 20 * shrink, 112, 4);
          ctx.fill();
          ctx.stroke();

          // Metal coating (e.g., red Cu on Fe, silver Ag on Cu)
          if (outcome.coatingColor && p > 0.08) {
            ctx.fillStyle = outcome.coatingColor;
            ctx.globalAlpha = Math.min(0.95, p * 1.15);
            ctx.beginPath();
            ctx.roundRect(-11 * shrink, -20, 22 * shrink, 78, 5);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
          ctx.restore();
        }

        // Gas bubbles animation
        if (outcome.gasProduced && outcome.reacts) {
          const spawnRate =
            outcome.intensity === 'explosive'
              ? 0.9
              : outcome.intensity === 'vigorous'
                ? 0.65
                : outcome.intensity === 'moderate'
                  ? 0.38
                  : 0.16;

          if (Math.random() < spawnRate) {
            bubblesRef.current.push({
              x: tubeX + 22 + Math.random() * 46,
              y: metal === 'Na' ? liquidTop + 6 : 230 + Math.random() * 65,
              r: 2 + Math.random() * 3.2,
              vy: 1.2 + Math.random() * 1.8,
            });
          }
        }
      } else {
        // Hovering metal sample above test tube ready to drop
        ctx.fillStyle = metalInfo.color;
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(tubeX + 34, 24, 22, 34, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(metal, tubeX + 45, 45);
      }

      // Update & draw bubbles
      const nextBubbles: Bubble[] = [];
      for (const b of bubblesRef.current) {
        b.y -= b.vy;
        b.x += (Math.random() - 0.5) * 0.9;
        if (b.y > liquidTop) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          nextBubbles.push(b);
        }
      }
      bubblesRef.current = nextBubbles;

      // Test tube glass outline
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(tubeX - 6, tubeTop);
      ctx.lineTo(tubeX, tubeTop + 8);
      ctx.lineTo(tubeX, tubeBottom - 45);
      ctx.arc(tubeX + tubeW / 2, tubeBottom - 45, tubeW / 2, Math.PI, 0, true);
      ctx.lineTo(tubeX + tubeW, tubeTop + 8);
      ctx.lineTo(tubeX + tubeW + 6, tubeTop);
      ctx.stroke();

      // Label
      ctx.fillStyle = '#334155';
      ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `${metalInfo.name} + ${reagentInfo.name}`,
        240,
        378
      );

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [metal, reagent, dropped, outcome, metalInfo, reagentInfo]);

  const handleReset = () => {
    setMetal('Fe');
    setReagent('CuSO4');
    setDropped(false);
  };

  return (
    <LabWrapper
      meta={meta}
      onReset={handleReset}
      onOpenLesson={onOpenLesson}
      footerNote="Dãy hoạt động hóa học: K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au."
    >
      <div className="lab-workspace-grid">
        <div className="lab-stage">
          <canvas
            ref={canvasRef}
            width={480}
            height={395}
            className="lab-canvas"
            aria-label="Ống nghiệm phản ứng dãy hoạt động hóa học của kim loại"
          />

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setDropped(true)}
              disabled={dropped}
            >
              <Play size={16} />
              Thả {metal} vào ống nghiệm
            </button>
            {dropped && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDropped(false)}
              >
                <FlaskConical size={16} />
                Rửa ống nghiệm & Thử lại
              </button>
            )}
          </div>
        </div>

        <div className="lab-controls">
          <div className="control-group">
            <h3 className="control-group-title">1. Chọn mẫu Kim loại</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {METALS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  className={`tab-pill ${metal === m.key ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}
                  onClick={() => {
                    setMetal(m.key);
                    setDropped(false);
                  }}
                >
                  {m.key}
                </button>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 8,
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>← Hoạt động mạnh</span>
              <span>Hoạt động yếu →</span>
            </div>
          </div>

          <div className="control-group">
            <h3 className="control-group-title">2. Chọn Dung dịch trong ống nghiệm</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {REAGENTS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  className={`tab-pill ${reagent === r.key ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}
                  onClick={() => {
                    setReagent(r.key);
                    setDropped(false);
                  }}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>

          {/* Result card */}
          <div
            className="control-group"
            style={{
              background: !dropped
                ? 'var(--bg-page)'
                : outcome.reacts
                  ? 'var(--success-soft)'
                  : 'var(--warning-soft)',
              borderColor: !dropped
                ? 'var(--border-subtle)'
                : outcome.reacts
                  ? '#86efac'
                  : '#fcd34d',
            }}
          >
            <h3 className="control-group-title">3. Kết quả quan sát & PTHH</h3>
            {!dropped ? (
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Hãy bấm nút <strong>“Thả {metal} vào ống nghiệm”</strong> để quan sát hiện tượng và xem phương trình hóa học.
              </p>
            ) : (
              <div style={{ fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div
                  className="mono"
                  style={{
                    padding: '8px 10px',
                    borderRadius: 8,
                    background: '#ffffff',
                    border: '1px solid var(--border-subtle)',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                  }}
                >
                  {outcome.equation}
                </div>
                <p style={{ margin: 0 }}>
                  <strong>Hiện tượng:</strong> {outcome.observation}
                </p>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  <strong>Giải thích:</strong> {outcome.explanation}
                </p>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 2 }}>
                  {REACTIVITY_ORDER.map((mKey) => (
                    <span
                      key={mKey}
                      className="mono"
                      style={{
                        padding: '2px 7px',
                        borderRadius: 6,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: mKey === metal ? 'var(--brand-primary)' : '#ffffff',
                        color: mKey === metal ? '#ffffff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {mKey}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </LabWrapper>
  );
};
