import React from 'react';
import { random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VectorCursor } from '../components/cursors/VectorCursor';
import { FullLxvWindow } from '../components/lxv-ui/FullLxvWindow';
import { LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../components/lxv-ui/LxvWindowFrame';
import {
  HiFiResourceBackCard,
  ModuleCardKind,
  renderModuleCard,
} from '../components/modules/ModuleWindows';
import { PROMO_TIMELINE } from '../config/masterTimeline';
import { SPRINGS } from '../config/timeline';
import { TOKENS } from '../config/tokens';
import { clamp, easeInOutCubic, easeOutExpo, easeOutQuint, lerp, quadBezier, Vec2 } from '../utils/math';
import { SCREEN_CX, SCREEN_CY, WIN_ORIGIN_X, WIN_ORIGIN_Y } from '../shots/Shot1/layout';

const MODULE_KINDS: ModuleCardKind[] = ['text', 'music', 'game', 'devtools'];

/** Concentric 回-shaped labyrinth grid coordinates around centered LXV window (1920x1080) */
interface MazeTile {
  id: number;
  x: number;
  y: number;
  kind: ModuleCardKind;
  ring: number;
  order: number;
}

const MAZE_TILES: MazeTile[] = (() => {
  const cols = 6;
  const rows = 4;
  const cw = 310;
  const ch = 258;
  const list: MazeTile[] = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Leave center 2x2 open for LXV main window
      if ((c === 2 || c === 3) && (r === 1 || r === 2)) continue;
      const x = 30 + c * cw + 150;
      const y = 24 + r * ch + 122;
      const dist = Math.hypot(x - SCREEN_CX, y - SCREEN_CY);
      const angle = Math.atan2(y - SCREEN_CY, x - SCREEN_CX);
      list.push({
        id: idx,
        x,
        y,
        kind: MODULE_KINDS[idx % 4],
        ring: dist < 680 ? 1 : 2,
        order: (dist < 680 ? 0 : 12) + ((angle + Math.PI) / (Math.PI * 2)) * 12,
      });
      idx++;
    }
  }
  return list.sort((a, b) => a.order - b.order);
})();

/** 160 deterministic Telegram-style evaporation particles spawned across the perimeter maze */
const EVAP_PARTICLES = Array.from({ length: 160 }, (_, i) => {
  const tile = MAZE_TILES[i % MAZE_TILES.length];
  return {
    id: i,
    x: tile.x + (random(`evx-${i}`) - 0.5) * 290,
    y: tile.y + (random(`evy-${i}`) - 0.5) * 230,
    dx: (random(`evdx-${i}`) - 0.5) * 190 + (tile.x - SCREEN_CX) * 0.28,
    dy: -80 - random(`evdy-${i}`) * 240,
    size: 3 + random(`evs-${i}`) * 6.5,
    delay: random(`evd-${i}`) * 0.22,
    color:
      i % 4 === 0
        ? '#F87171'
        : i % 4 === 1
          ? '#60CDFF'
          : i % 4 === 2
            ? '#E8B04B'
            : '#FFFFFF',
  };
});

/** Authentic Channel Preview workspace shown inside Transition B before clicking Join */
const ChannelPreviewWorkspace: React.FC<{ t: number; joinClicked: boolean }> = ({ t, joinClicked }) => {
  const sparks = [25, 115, 205, 295];
  return (
    <div style={{ width: 920, height: 676, position: 'relative', fontFamily: TOKENS.fontSans }}>
      <div style={{ height: 44, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>
          休息室 <span style={{ fontWeight: 400, fontSize: 12.5, color: TOKENS.textSecondary }}>· 语音频道 · 0 人在场 · 尚未加入</span>
        </span>
        <span style={{ fontSize: 12, color: TOKENS.textSecondary }}>频道预览：尚未加入语音频道</span>
      </div>

      {/* Dashed Gravity Well + 4 Centripetal Blue Sparks (exact preview-1280x720-1.png) */}
      <svg width={920} height={676} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <circle cx={460} cy={312} r={148} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} strokeDasharray="4 6" />
        {sparks.map((deg, idx) => {
          const cycle = ((t * 0.45 + idx * 0.25) % 1);
          const r = lerp(170, 56, cycle * cycle);
          const rad = (deg * Math.PI) / 180;
          const op = Math.sin(cycle * Math.PI) * 0.85;
          return <circle key={deg} cx={460 + Math.cos(rad) * r} cy={312 + Math.sin(rad) * r} r={3.2} fill={TOKENS.accentBlue} fillOpacity={op} />;
        })}
      </svg>

      {/* Center Self Anchor */}
      <div style={{ position: 'absolute', left: 460, top: 312, transform: 'translate(-50%, -44%)', textAlign: 'center' }}>
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: '50%',
            background: TOKENS.selfDiscBg,
            color: '#10100E',
            fontSize: 34,
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 0 2.5px #1C1E21, 0 0 0 4.5px ${TOKENS.accentBlue}`,
          }}
        >
          凉
        </div>
        <div style={{ marginTop: 6, fontSize: 13 }}>凉席</div>
        <div style={{ marginTop: 2, fontSize: 11.5, color: TOKENS.textSecondary }}>尚未加入语音频道</div>
      </div>

      {/* Bottom Join Channel Accent Button */}
      <div
        style={{
          position: 'absolute',
          left: 460,
          bottom: 28,
          transform: `translateX(-50%) scale(${joinClicked ? 0.94 : 1})`,
          height: 50,
          padding: '0 32px',
          borderRadius: 16,
          background: TOKENS.accentBlue,
          color: '#06141F',
          fontSize: 14.5,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span>🎙</span>
        <span>{joinClicked ? '正在加入…' : '加入频道'}</span>
      </div>
    </div>
  );
};

/**
 * Act 2 (18.45–40.45s) + Transition B (40.45–42.45s):
 * - S2-1 (18.45–20.45): 3D paper pull-out of modules
 * - S2-2 (20.45–24.45): Honkai Star Rail Light-Cone 3D rotating module cylinder
 * - S2-3 (24.45–28.45): Focus module beside main window -> 0.250s exact half-beat flash cuts
 * - S2-4 (28.45–32.05): Pull back -> 回-shaped module maze + 「你的模块，你做主」
 * - S2-5 (32.05–32.45+): Alert crimson 「模块太多？也无所谓。」 -> 32.45s Telegram particle evaporation
 * - S2-6 (32.45–40.45): Fresh emerald green bg + 360° long-edge flip -> Hi-Fi resource comparison dashboard
 * - T2-1 (40.45–42.45): Flip back to front LXV -> fade green to dark -> Channel Preview -> click Join
 */
export const Act2AndTransB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { act2, transB } = PROMO_TIMELINE;

  // =========================================================================
  // S2-1 (18.45–20.45s): 3D Paper Slide Pull-Out
  // =========================================================================
  if (t < act2.cylinderStart) {
    const p = clamp((t - act2.paperPullStart) / (act2.paperPullEnd - act2.paperPullStart), 0, 1);
    const e = easeOutQuint(p);
    return (
      <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden', perspective: 1400 }}>
        {/* Main window recedes softly to the left */}
        <div
          style={{
            position: 'absolute',
            left: WIN_ORIGIN_X,
            top: WIN_ORIGIN_Y,
            transform: `translate3d(${-e * 280}px, 0, ${-e * 260}px) rotateY(${e * 18}deg) scale(${lerp(1.04, 0.78, e)})`,
            opacity: lerp(1, 0.45, e),
          }}
        >
          <FullLxvWindow theme="dark" frame={frame} liveIntensity={0.6} />
        </div>

        {/* 4 Module Windows fan out cleanly like crisp 3D sheets */}
        {MODULE_KINDS.map((kind, i) => {
          const itemP = easeOutExpo(clamp((p - i * 0.14) / 0.55, 0, 1));
          const targetX = 360 + i * 330;
          const targetY = 340 + (i % 2 === 0 ? -45 : 45);
          return (
            <div
              key={kind}
              style={{
                position: 'absolute',
                left: lerp(WIN_ORIGIN_X + 320, targetX, itemP),
                top: lerp(WIN_ORIGIN_Y + 90, targetY, itemP),
                transform: `translate(-50%, -50%) translateZ(${lerp(-120, 60 - i * 20, itemP)}px) rotateY(${lerp(-35, -10 + i * 7, itemP)}deg) scale(${lerp(0.25, 0.82, itemP)})`,
                opacity: clamp(itemP * 1.6, 0, 1),
              }}
            >
              {renderModuleCard(kind, 560, 380, t)}
            </div>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // S2-2 (20.45–24.45s): Honkai Star Rail Light-Cone 3D Rotating Cylinder
  // =========================================================================
  if (t < act2.focusDropStart) {
    const p = clamp((t - act2.cylinderStart) / (act2.cylinderEnd - act2.cylinderStart), 0, 1);
    const orbitAngle = p * Math.PI * 1.65; // Smooth sweeping rotation
    const numCards = 8;
    const radiusX = 670;
    const radiusZ = 420;

    const cards = Array.from({ length: numCards }, (_, i) => {
      const a = orbitAngle + (i / numCards) * Math.PI * 2;
      const x = SCREEN_CX + Math.sin(a) * radiusX;
      const z = Math.cos(a) * radiusZ; // +420 front, -420 back
      const depthNorm = (z + radiusZ) / (2 * radiusZ); // 0..1
      return {
        i,
        kind: MODULE_KINDS[i % 4],
        x,
        y: SCREEN_CY + Math.sin(a * 2) * 18,
        z,
        depthNorm,
        rotY: (Math.sin(a) * -32),
        scale: lerp(0.54, 1.04, depthNorm),
        opacity: lerp(0.28, 1.0, Math.pow(depthNorm, 1.3)),
      };
    }).sort((a, b) => a.z - b.z);

    return (
      <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden', perspective: 1600 }}>
        {/* Luminous Light-Cone Floor Halo */}
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <ellipse cx={SCREEN_CX} cy={SCREEN_CY + 240} rx={680} ry={130} fill="none" stroke="rgba(96,205,255,0.18)" strokeWidth={1.5} strokeDasharray="6 10" />
          <ellipse cx={SCREEN_CX} cy={SCREEN_CY + 240} rx={480} ry={88} fill="none" stroke="rgba(232,176,75,0.14)" strokeWidth={1.2} />
        </svg>

        {cards.map((c) => (
          <div
            key={c.i}
            style={{
              position: 'absolute',
              left: c.x,
              top: c.y,
              transform: `translate(-50%, -50%) rotateY(${c.rotY}deg) scale(${c.scale})`,
              opacity: c.opacity,
              zIndex: Math.round(c.depthNorm * 50),
            }}
          >
            {renderModuleCard(c.kind, 560, 380, t)}
          </div>
        ))}

        {/* Editorial bottom caption */}
        <div
          style={{
            position: 'absolute',
            bottom: 48,
            width: '100%',
            textAlign: 'center',
            fontFamily: TOKENS.fontMono,
            fontSize: 13,
            letterSpacing: 3,
            color: 'rgba(255,255,255,0.52)',
          }}
        >
          INDEPENDENT MODULE ECOSYSTEM · OPEN SPEC
        </div>
      </div>
    );
  }

  // =========================================================================
  // S2-3 (24.45–28.45s): Focus Drop + Exact 0.250s Half-Beat Rapid Flash Cuts!
  // =========================================================================
  if (t < act2.mazeStart) {
    const isRapid = t >= act2.rapidCutStart;
    const dropP = easeOutExpo(clamp((t - act2.focusDropStart) / 0.65, 0, 1));
    const cutIdx = isRapid ? Math.floor((t - act2.rapidCutStart) / 0.25) : 0;
    const cutLocal = isRapid ? ((t - act2.rapidCutStart) % 0.25) / 0.25 : 1;
    const activeKind = MODULE_KINDS[cutIdx % 4];
    const punchScale = isRapid ? lerp(1.06, 1.0, easeOutExpo(cutLocal)) : lerp(0.86, 1.0, dropP);

    return (
      <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.45,
          }}
        />

        {/* LXV Main Window anchored cleanly on left */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 230,
            transformOrigin: 'top left',
            transform: `scale(0.86)`,
          }}
        >
          <FullLxvWindow theme="dark" frame={frame} liveIntensity={0.75} />
        </div>

        {/* Independent Module Window snapped right beside main window, rapid-cutting every 0.250s */}
        <div
          style={{
            position: 'absolute',
            left: 1228,
            top: 280,
            transformOrigin: 'center center',
            transform: `translate3d(${lerp(220, 0, dropP)}px, 0, 0) scale(${punchScale})`,
          }}
        >
          {renderModuleCard(activeKind, 610, 460, t)}
        </div>
      </div>
    );
  }

  // =========================================================================
  // S2-4 (28.45–32.05s) + S2-5 (32.05–33.65s) + S2-6 (32.45–40.45s) + T2-1 (40.45–42.45s)
  // =========================================================================
  const isAlertRed = t >= act2.mazeAlertAt && t < act2.evaporateAt;
  const isEvaporated = t >= act2.evaporateAt;
  const isTransB = t >= transB.start;

  // Dynamic background color transition:
  // Obsidian (#09090B) -> Alert Crimson (32.05..32.45) -> Fresh Emerald Green (32.45..40.45) -> Obsidian (40.45..42.45)
  let bgStyle: string = TOKENS.canvasBg;
  if (isAlertRed) {
    bgStyle = 'radial-gradient(circle at 50% 50%, #991B1B 0%, #450A0A 68%, #1C0505 100%)';
  } else if (isEvaporated && !isTransB) {
    const greenIn = easeOutExpo(clamp((t - act2.evaporateAt) / 0.55, 0, 1));
    bgStyle = `radial-gradient(circle at 50% 48%, rgba(22, 92, 62, ${0.95 * greenIn}) 0%, rgba(12, 46, 33, ${0.98 * greenIn}) 58%, #09090B 100%)`;
  } else if (isTransB) {
    const fadeOut = 1 - easeInOutCubic(clamp((t - transB.start) / 1.1, 0, 1));
    bgStyle = `radial-gradient(circle at 50% 48%, rgba(22, 92, 62, ${0.9 * fadeOut}) 0%, rgba(12, 46, 33, ${0.92 * fadeOut}) 58%, #09090B 100%)`;
  }

  // Maze progress (28.45 -> 32.05)
  const mazeP = clamp((t - act2.mazeStart) / (act2.mazeAlertAt - act2.mazeStart), 0, 1);

  // Main window scale & 360° horizontal long-edge flip (rotateX: 0 -> 180 -> 360)
  let winScale = 1.0;
  let flipDeg = 0;

  if (!isEvaporated) {
    winScale = lerp(0.86, 0.56, easeOutQuint(mazeP));
  } else if (!isTransB) {
    const recoverScale = spring({
      frame: Math.round((t - act2.evaporateAt) * fps),
      fps,
      config: SPRINGS.panelFloat,
    });
    winScale = lerp(0.56, 0.96, recoverScale);
    if (t >= act2.flipStart) {
      const flipP = easeInOutCubic(clamp((t - act2.flipStart) / (act2.flipSettled - act2.flipStart), 0, 1));
      // Full dramatic 180° reveal along long horizontal axis (rotateX) -> holds back dashboard
      flipDeg = lerp(0, 180, flipP);
    }
  } else {
    // Transition B: Flip from 180° -> 360° back to crisp front LXV window!
    const flipBackP = easeInOutCubic(clamp((t - transB.start) / (transB.flipBackEnd - transB.start), 0, 1));
    flipDeg = lerp(180, 360, flipBackP);
    winScale = lerp(0.96, 1.0, flipBackP);
  }

  const showBackFace = flipDeg > 90 && flipDeg < 270;
  const dashboardReveal = clamp((t - (act2.flipStart + 0.65)) / 0.85, 0, 1);

  // Transition B cursor glides to "休息室" -> "加入频道"
  const showTransBCursor = isTransB && t >= transB.flipBackEnd;
  const chPos: Vec2 = { x: WIN_ORIGIN_X + 120, y: WIN_ORIGIN_Y + 212 };
  const joinPos: Vec2 = { x: WIN_ORIGIN_X + 820, y: WIN_ORIGIN_Y + 667 };
  let tbCursor: Vec2 = chPos;
  if (t < transB.clickChannelAt) {
    const p = easeOutQuint(clamp((t - transB.flipBackEnd) / Math.max(0.1, transB.clickChannelAt - transB.flipBackEnd), 0, 1));
    tbCursor = quadBezier({ x: SCREEN_CX, y: SCREEN_CY }, { x: 640, y: 380 }, chPos, p);
  } else {
    const p = easeInOutCubic(clamp((t - transB.clickChannelAt) / Math.max(0.1, transB.clickJoinAt - transB.clickChannelAt), 0, 1));
    tbCursor = quadBezier(chPos, { x: 680, y: 540 }, joinPos, p);
  }

  return (
    <div style={{ width: 1920, height: 1080, background: bgStyle, position: 'relative', overflow: 'hidden', perspective: 1700 }}>
      {/* S2-4 / S2-5 Giant Editorial Kinetic Typography over maze */}
      {!isEvaporated && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 55,
          }}
        >
          <div
            style={{
              padding: isAlertRed ? '26px 56px' : '22px 52px',
              borderRadius: 24,
              background: isAlertRed
                ? 'radial-gradient(ellipse at center, rgba(69,10,10,0.88) 0%, rgba(28,5,5,0.68) 65%, rgba(28,5,5,0) 100%)'
                : 'radial-gradient(ellipse at center, rgba(9,9,11,0.82) 0%, rgba(9,9,11,0.52) 65%, rgba(9,9,11,0) 100%)',
              fontSize: isAlertRed ? 112 : 126,
              fontWeight: 800,
              letterSpacing: isAlertRed ? 4 : 8,
              color: isAlertRed ? '#FEF2F2' : '#FFFFFF',
              textShadow: isAlertRed
                ? '0 0 42px rgba(239,68,68,0.9), 0 8px 28px rgba(0,0,0,0.92)'
                : '0 8px 36px rgba(0,0,0,0.95), 0 0 24px rgba(96,205,255,0.22)',
              transform: `scale(${isAlertRed ? 1.03 : lerp(0.9, 1.0, easeOutExpo(mazeP))})`,
              whiteSpace: 'nowrap',
            }}
          >
            {isAlertRed ? '模块太多？也无所谓。' : '你的模块，你做主'}
          </div>
        </div>
      )}

      {/* S2-4 回-Shaped Labyrinth Maze Filling 99% of Screen (evaporates instantly at 32.45s!) */}
      {!isEvaporated &&
        MAZE_TILES.map((tile, i) => {
          const appearAt = (i / MAZE_TILES.length) * 0.82;
          const tileP = clamp((mazeP - appearAt) / 0.16, 0, 1);
          if (tileP <= 0.01) return null;
          const s = easeOutExpo(tileP) * 0.52;
          return (
            <div
              key={tile.id}
              style={{
                position: 'absolute',
                left: tile.x,
                top: tile.y,
                transform: `translate(-50%, -50%) scale(${s})`,
                opacity: isAlertRed ? 0.96 : 0.9,
                zIndex: 12,
                outline: isAlertRed ? '2px solid rgba(248,113,113,0.65)' : 'none',
                borderRadius: 12,
              }}
            >
              {renderModuleCard(tile.kind, 560, 380, t)}
            </div>
          );
        })}

      {/* S2-5 Telegram-Style Crystalline Particle Evaporation (32.45s – 33.95s) */}
      {isEvaporated && t < act2.evaporateAt + 1.5 && (
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 40 }}>
          {EVAP_PARTICLES.map((pt) => {
            const lp = clamp((t - act2.evaporateAt - pt.delay) / 1.15, 0, 1);
            if (lp <= 0 || lp >= 1) return null;
            const e = easeOutQuint(lp);
            return (
              <circle
                key={pt.id}
                cx={pt.x + pt.dx * e}
                cy={pt.y + pt.dy * e}
                r={Math.max(0.8, pt.size * (1 - lp * 0.8))}
                fill={pt.color}
                fillOpacity={(1 - lp) * 0.9}
              />
            );
          })}
        </svg>
      )}

      {/* Center LXV Window (360° Long-Edge Flip Card) */}
      <div
        style={{
          position: 'absolute',
          left: SCREEN_CX,
          top: SCREEN_CY,
          width: LXV_WINDOW_WIDTH,
          height: LXV_WINDOW_HEIGHT,
          transform: `translate(-50%, -50%) scale(${winScale}) rotateX(${flipDeg}deg)`,
          transformStyle: 'preserve-3d',
          zIndex: 25,
        }}
      >
        {showBackFace ? (
          <div style={{ transform: 'rotateX(180deg)' }}>
            <HiFiResourceBackCard revealProgress={dashboardReveal} />
          </div>
        ) : (
          <FullLxvWindow
            theme="dark"
            frame={frame}
            liveIntensity={0.85}
            customWorkspace={
              isTransB && t >= transB.clickChannelAt - 0.05 ? (
                <ChannelPreviewWorkspace t={t} joinClicked={t >= transB.clickJoinAt} />
              ) : undefined
            }
          />
        )}
      </div>

      {/* Transition B Cursor */}
      {showTransBCursor && (
        <VectorCursor
          variant="classic"
          size={34}
          x={tbCursor.x}
          y={tbCursor.y}
          scale={Math.abs(t - transB.clickJoinAt) < 0.06 || Math.abs(t - transB.clickChannelAt) < 0.06 ? 0.82 : 1}
          zIndex={90}
        />
      )}
    </div>
  );
};
