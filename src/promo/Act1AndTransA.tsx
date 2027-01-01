import React from 'react';
import { random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CursorTrailItem, CursorTrailLayer } from '../components/cursors/CursorTrail';
import { VectorCursor } from '../components/cursors/VectorCursor';
import { BurstExplosionFX } from '../components/effects/BurstExplosionFX';
import { MagneticSnapFX } from '../components/effects/MagneticSnapFX';
import { FullLxvWindow } from '../components/lxv-ui/FullLxvWindow';
import { LxvWindowFrame, LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../components/lxv-ui/LxvWindowFrame';
import { LxvPieceId, renderLxvPiece } from '../components/lxv-ui/renderPiece';
import { PROMO_TIMELINE } from '../config/masterTimeline';
import { SPRINGS } from '../config/timeline';
import { TOKENS } from '../config/tokens';
import {
  Vec2,
  clamp,
  cubicBezierPoint,
  easeInExpo,
  easeInOutCubic,
  easeOutExpo,
  easeOutQuint,
  lerp,
  quadBezier,
} from '../utils/math';
import { LXV_PIECES, PIECE_BY_ID, SCREEN_CX, SCREEN_CY, SWARM_CURSORS, WIN_ORIGIN_X, WIN_ORIGIN_Y } from '../shots/Shot1/layout';

const CUT_INCOMING: Record<string, { dx: number; dy: number; bendX: number; bendY: number; rot: number }> = {
  c1: { dx: -320, dy: 145, bendX: -85, bendY: -95, rot: -5.5 },
  c2: { dx: -260, dy: -200, bendX: 90, bendY: -90, rot: 6.5 },
  c3: { dx: -240, dy: 220, bendX: -110, bendY: 65, rot: -4.5 },
  c4: { dx: 300, dy: -160, bendX: 95, bendY: 85, rot: 7.0 },
};

/**
 * Act 1 (0.00–16.45s) + Transition A (16.45–18.45s) strictly locked to Velvet Orbit.wav 120 BPM.
 * Zero heavy CSS blur/backdrop-filter so 1080p full-length render runs fast and razor-sharp.
 */
export const Act1AndTransA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { act1, transA } = PROMO_TIMELINE;

  // =========================================================================
  // TRANSITION A (16.45s – 18.45s): Apple Diagonal Light/Dark Sweep + Hex Click
  // =========================================================================
  if (t >= transA.start) {
    // Diagonal wipe progress: 0 -> 1 (dark to light), then 1 -> 0 (light back to dark)
    let sweepPos = -0.35; // -0.35 (off top-left) -> 1.35 (off bottom-right)
    let showLightOverlay = false;
    let lightClip = 'polygon(0 0, 0 0, 0 0)';

    if (t >= transA.lightSweepInStart && t < transA.lightSweepInEnd) {
      const p = easeInOutCubic((t - transA.lightSweepInStart) / (transA.lightSweepInEnd - transA.lightSweepInStart));
      sweepPos = lerp(-0.15, 1.15, p);
      showLightOverlay = true;
      const diag = sweepPos * 200; // 0..200%
      lightClip = `polygon(0% 0%, ${diag}% 0%, 0% ${diag}%)`;
    } else if (t >= transA.lightSweepInEnd && t < transA.lightSweepBackStart) {
      showLightOverlay = true;
      lightClip = 'polygon(0% 0%, 220% 0%, 0% 220%)';
    } else if (t >= transA.lightSweepBackStart && t < transA.lightSweepBackEnd) {
      const p = easeInOutCubic(
        (t - transA.lightSweepBackStart) / (transA.lightSweepBackEnd - transA.lightSweepBackStart),
      );
      sweepPos = lerp(1.15, -0.15, p);
      showLightOverlay = true;
      const diag = sweepPos * 200;
      lightClip = `polygon(0% 0%, ${diag}% 0%, 0% ${diag}%)`;
    }

    // Cursor glides from center to Hexagon "文字" button (window-local: 296+32=328, 44+34=78 -> screen: 648, 258)
    const hexTarget: Vec2 = { x: WIN_ORIGIN_X + 328, y: WIN_ORIGIN_Y + 78 };
    const moveT = easeInOutCubic(
      clamp((t - transA.cursorMoveStart) / (transA.hexClickAt - transA.cursorMoveStart), 0, 1),
    );
    const cursorPos = quadBezier(
      { x: SCREEN_CX, y: SCREEN_CY },
      { x: SCREEN_CX - 140, y: SCREEN_CY - 220 },
      hexTarget,
      moveT,
    );
    const clickDelta = t - transA.hexClickAt;
    const clickSqueeze = clickDelta >= 0 && clickDelta <= 0.12 ? 1 - Math.sin((clickDelta / 0.12) * Math.PI) * 0.24 : 1;
    const clickRippleP = clickDelta >= 0 && clickDelta <= 0.28 ? clickDelta / 0.28 : -1;

    // Gentle subtle camera push toward the left module rail right as cursor clicks
    const pushT = easeOutQuint(clamp((t - transA.cursorMoveStart) / 0.6, 0, 1));
    const camScale = lerp(1.0, 1.045, pushT);
    const camX = lerp(0, 28, pushT);
    const camY = lerp(0, 16, pushT);

    return (
      <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.075) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translate3d(${camX}px, ${camY}px, 0) scale(${camScale})`,
            transformOrigin: '50% 50%',
          }}
        >
          {/* Base Dark Lxvoice Main Window */}
          <div style={{ position: 'absolute', left: WIN_ORIGIN_X, top: WIN_ORIGIN_Y }}>
            <FullLxvWindow theme="dark" frame={frame} liveIntensity={0.85} hexClicked={clickDelta >= 0} />
          </div>

          {/* Diagonal Light Curtain Theme Overlay */}
          {showLightOverlay && (
            <div
              style={{
                position: 'absolute',
                left: WIN_ORIGIN_X,
                top: WIN_ORIGIN_Y,
                clipPath: lightClip,
                WebkitClipPath: lightClip,
              }}
            >
              <FullLxvWindow theme="light" frame={frame} liveIntensity={0.85} />
            </div>
          )}

          {/* Crisp Diagonal Specular Light Seam right on the curtain edge */}
          {sweepPos > -0.1 && sweepPos < 1.1 && (
            <div
              style={{
                position: 'absolute',
                left: WIN_ORIGIN_X,
                top: WIN_ORIGIN_Y,
                width: LXV_WINDOW_WIDTH,
                height: LXV_WINDOW_HEIGHT,
                borderRadius: 10,
                overflow: 'hidden',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: `${sweepPos * 200 - 14}%`,
                  top: -320,
                  width: 90,
                  height: 1600,
                  transform: 'rotate(29deg)',
                  transformOrigin: 'top left',
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(96,205,255,0.3) 70%, rgba(255,255,255,0) 100%)',
                }}
              />
            </div>
          )}

          {/* Click ripple on Hex Module Tile */}
          {clickRippleP >= 0 && (
            <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <circle
                cx={hexTarget.x}
                cy={hexTarget.y}
                r={8 + easeOutExpo(clickRippleP) * 56}
                fill="none"
                stroke={TOKENS.accentBlue}
                strokeWidth={Math.max(1, (1 - clickRippleP) * 3)}
                strokeOpacity={(1 - clickRippleP) * 0.9}
              />
            </svg>
          )}

          <VectorCursor
            variant="classic"
            size={34}
            x={cursorPos.x}
            y={cursorPos.y}
            scale={clickSqueeze}
            zIndex={90}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // S1-5: 4 HARD-CUT CENTERED LOCKED-CURSOR CLOSE-UPS (10.45s – 14.45s, 1.0s each)
  // =========================================================================
  const activeCutIdx = act1.quickCuts.findIndex((c) => t >= c.start && t < c.end);
  if (activeCutIdx !== -1) {
    const cut = act1.quickCuts[activeCutIdx];
    const localSec = t - cut.start;
    const snapSec = cut.snapAt - cut.start;
    const piece = PIECE_BY_ID[cut.pieceId];
    const inc = CUT_INCOMING[cut.id];

    const evalPiece = (ls: number) => {
      const p = clamp(ls / snapSec, 0, 1);
      const eased = easeOutQuint(p);
      const startPt = { x: piece.x + inc.dx, y: piece.y + inc.dy };
      const ctrlPt = { x: piece.x + inc.dx * 0.5 + inc.bendX, y: piece.y + inc.dy * 0.5 + inc.bendY };
      if (ls < snapSec) {
        return { pos: quadBezier(startPt, ctrlPt, { x: piece.x, y: piece.y }, eased), rot: lerp(inc.rot, 0, eased), scale: lerp(1.07, 1.02, eased), grabbed: true };
      }
      const sp = spring({ frame: Math.round((ls - snapSec) * fps), fps, config: SPRINGS.magneticSnap });
      return { pos: { x: piece.x, y: piece.y }, rot: 0, scale: lerp(1.045, 1.0, sp), grabbed: false };
    };

    const evalCursor = (ls: number): Vec2 => {
      const st = evalPiece(ls);
      const base = { x: st.pos.x + piece.grabLocalX, y: st.pos.y + piece.grabLocalY };
      if (ls <= snapSec) return base;
      const r = easeOutExpo(clamp((ls - snapSec) / 0.28, 0, 1));
      return { x: base.x + r * 26, y: base.y + r * 20 };
    };

    const curPiece = evalPiece(localSec);
    const curCursor = evalCursor(localSec);
    const snapDeltaFrames = Math.round((localSec - snapSec) * fps);
    const zoom = lerp(1.72, 1.9, easeOutExpo(clamp(localSec / 0.2, 0, 1))) + (localSec >= snapSec ? Math.sin(clamp((localSec - snapSec) / 0.22, 0, 1) * Math.PI) * 0.05 : 0);
    const bx = SCREEN_CX - curCursor.x * zoom;
    const by = SCREEN_CY - curCursor.y * zoom;

    const trailPts: Vec2[] = [];
    for (let k = 6; k >= 0; k--) {
      const sCur = evalCursor(Math.max(0, localSec - k * 0.025));
      trailPts.push({ x: SCREEN_CX + (sCur.x - curCursor.x) * zoom, y: SCREEN_CY + (sCur.y - curCursor.y) * zoom });
    }
    const futureIds = new Set<LxvPieceId>(act1.quickCuts.slice(activeCutIdx + 1).map((c) => c.pieceId));

    return (
      <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: -128,
            transform: `translate3d(${bx % 64}px, ${by % 64}px, 0)`,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.13) 1.25px, transparent 1.25px)',
            backgroundSize: '64px 64px',
            opacity: 0.42,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 50%, ${cut.color}22 0%, rgba(9,9,11,0) 56%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: LXV_WINDOW_WIDTH,
            height: LXV_WINDOW_HEIGHT,
            transformOrigin: '0px 0px',
            transform: `translate3d(${bx}px, ${by}px, 0) scale(${zoom})`,
          }}
        >
          <LxvWindowFrame slotOutlineOpacity={0.9}>
            {LXV_PIECES.map((item) => {
              if (item.id === cut.pieceId) {
                return (
                  <div
                    key={item.id}
                    style={{
                      position: 'absolute',
                      left: curPiece.pos.x,
                      top: curPiece.pos.y,
                      width: item.width,
                      height: item.height,
                      transform: `rotate(${curPiece.rot}deg) scale(${curPiece.scale})`,
                      transformOrigin: `${item.grabLocalX}px ${item.grabLocalY}px`,
                      zIndex: 50,
                    }}
                  >
                    {renderLxvPiece(item.id, frame, 0.85)}
                  </div>
                );
              }
              return (
                <div
                  key={item.id}
                  style={{
                    position: 'absolute',
                    left: item.x,
                    top: item.y,
                    width: item.width,
                    height: item.height,
                    opacity: futureIds.has(item.id) ? 0.12 : 0.92,
                    zIndex: item.zOrder,
                  }}
                >
                  {renderLxvPiece(item.id, frame, 0.6)}
                </div>
              );
            })}
            <MagneticSnapFX
              x={piece.x}
              y={piece.y}
              width={piece.width}
              height={piece.height}
              color={cut.color}
              localFrame={snapDeltaFrames * 2}
            />
          </LxvWindowFrame>
        </div>
        <CursorTrailLayer trails={[{ id: cut.id, color: cut.color, points: trailPts, opacity: 0.92, width: 8 }]} zIndex={75} />
        <VectorCursor variant="neon" color={cut.color} size={46} x={SCREEN_CX} y={SCREEN_CY} rotation={curPiece.grabbed ? -6 : 0} zIndex={80} />
        <div
          style={{
            position: 'absolute',
            left: 48,
            top: 42,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: TOKENS.fontMono,
            fontSize: 12,
            letterSpacing: 1.8,
            color: 'rgba(255,255,255,0.65)',
            zIndex: 90,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: cut.color }} />
          <span>0{activeCutIdx + 1} / 04</span>
          <span style={{ opacity: 0.3 }}>—</span>
          <span style={{ color: '#FFF', fontWeight: 600 }}>{cut.label}</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // S1-1..S1-4 & S1-6: Main Stage Choreography (0.00–10.45s & 14.45–16.45s)
  // =========================================================================
  const baseSpring =
    t >= act1.basePop
      ? spring({ frame: Math.round((t - act1.basePop) * fps), fps, config: SPRINGS.snappyPop })
      : 0;

  let camScale = 1.0;
  let camRotX = 0;
  let camRotY = 0;
  let camRotZ = 0;
  let bgDim = 1.0;
  let shakeX = 0;
  let shakeY = 0;

  // S1-3: Push in on default cursor + escalating shake -> Boom at 8.45s
  if (t >= act1.cursorEnterStart && t < act1.boomAt) {
    const zT = easeInOutCubic(clamp((t - act1.cursorEnterStart) / 0.55, 0, 1));
    camScale = lerp(1.0, 2.15, zT);
    bgDim = lerp(1.0, 0.36, zT);
    if (t >= act1.shakeStart) {
      const p = clamp((t - act1.shakeStart) / (act1.boomAt - act1.shakeStart), 0, 1);
      const amp = Math.pow(p, 2.0) * 12;
      shakeX = (random(`a1-sx-${frame}`) - 0.5) * 2 * amp;
      shakeY = (random(`a1-sy-${frame}`) - 0.5) * 2 * amp;
    }
  } else if (t >= act1.boomAt && t < act1.tilt3dEnd) {
    // S1-4: Quick explosive pull-back into 3D oblique perspective sweep
    const tiltIn = easeOutExpo(clamp((t - act1.boomAt) / 0.45, 0, 1));
    const drift = clamp((t - act1.boomAt) / (act1.tilt3dEnd - act1.boomAt), 0, 1);
    camScale = lerp(1.35, 0.88, tiltIn) + drift * 0.04;
    camRotX = lerp(0, 24, tiltIn) - drift * 4;
    camRotY = lerp(0, -18, tiltIn) + drift * 8;
    camRotZ = lerp(0, 6.5, tiltIn) - drift * 2.5;
    if (t - act1.boomAt < 0.14) {
      const k = 1 - (t - act1.boomAt) / 0.14;
      shakeX = (random(`a1-bx-${frame}`) - 0.5) * 26 * k;
      shakeY = (random(`a1-by-${frame}`) - 0.5) * 26 * k;
    }
  } else if (t >= act1.rewindStart) {
    // S1-6: Rewind pull straight + collapse snap into assembled UI at 16.45s
    const p = clamp((t - act1.rewindStart) / (act1.rewindCollapseAt - act1.rewindStart), 0, 1);
    const rebound =
      t >= act1.rewindCollapseAt
        ? spring({ frame: Math.round((t - act1.rewindCollapseAt) * fps), fps, config: SPRINGS.snappyPop })
        : 0;
    camScale = lerp(1.06, 0.94, p) + rebound * 0.06;
  }

  // Piece evaluator synced to Act 1 timestamps
  const evalPieceAct1 = (idx: number, curSec: number) => {
    const piece = LXV_PIECES[idx];
    const popSec = act1.piecePops[idx];
    if (curSec >= act1.rewindStart) {
      return { x: piece.x, y: piece.y, rot: 0, scale: 1, opacity: 1, grabbed: false };
    }
    if (curSec < popSec) {
      return { x: piece.x + piece.scatterDx, y: piece.y + piece.scatterDy, rot: piece.scatterRot, scale: 0, opacity: 0, grabbed: false };
    }
    const popSp = spring({ frame: Math.round((curSec - popSec) * fps), fps, config: SPRINGS.snappyPop });
    const ph = curSec * 2.5 + idx * 1.1;
    const ox = piece.x + piece.scatterDx + Math.sin(ph) * 6;
    const oy = piece.y + piece.scatterDy + Math.cos(ph * 0.8) * 5;
    const grabSec = 8.78 + idx * 0.05;
    const dragStart = grabSec + 0.16;
    const dragEnd = 10.25 + (idx % 3) * 0.06;
    if (curSec < grabSec) {
      return { x: ox, y: oy, rot: piece.scatterRot, scale: popSp * piece.scatterScale, opacity: clamp(popSp * 1.3, 0, 1), grabbed: false };
    }
    const gPh = grabSec * 2.5 + idx * 1.1;
    const g0 = { x: piece.x + piece.scatterDx + Math.sin(gPh) * 6, y: piece.y + piece.scatterDy + Math.cos(gPh * 0.8) * 5 };
    const dragT = clamp((curSec - dragStart) / (dragEnd - dragStart), 0, 1);
    const pos = quadBezier(g0, { x: (g0.x + piece.x) / 2 + piece.arcBendX, y: (g0.y + piece.y) / 2 + piece.arcBendY }, { x: piece.x, y: piece.y }, easeInOutCubic(dragT));
    return {
      x: pos.x,
      y: pos.y,
      rot: lerp(piece.scatterRot, 0, easeOutQuint(dragT)),
      scale: curSec < dragEnd ? 1.04 : 1.0,
      opacity: 1,
      grabbed: curSec >= grabSec && curSec < dragEnd,
    };
  };

  // 42 Burst Cursor positions (seconds-based)
  const evalSwarmPos = (c: (typeof SWARM_CURSORS)[number], curSec: number): Vec2 => {
    if (curSec <= act1.boomAt) return { x: SCREEN_CX, y: SCREEN_CY };
    const burstEnd: Vec2 = {
      x: SCREEN_CX + Math.cos(c.burstAngleRad) * c.burstRadius,
      y: SCREEN_CY + Math.sin(c.burstAngleRad) * c.burstRadius * 0.74,
    };
    if (curSec < act1.boomAt + 0.36) {
      const e = easeOutExpo(clamp((curSec - act1.boomAt) / 0.36, 0, 1));
      const ang = c.burstAngleRad - (1 - e) * 0.22;
      return { x: SCREEN_CX + Math.cos(ang) * c.burstRadius * e, y: SCREEN_CY + Math.sin(ang) * c.burstRadius * 0.74 * e };
    }
    if (curSec < act1.rewindStart) {
      if (c.assignedPieceId) {
        const idx = LXV_PIECES.findIndex((p) => p.id === c.assignedPieceId);
        const piece = LXV_PIECES[idx];
        const grabSec = 8.78 + idx * 0.05;
        if (curSec < grabSec) {
          const st = evalPieceAct1(idx, grabSec);
          const gw = { x: WIN_ORIGIN_X + st.x + piece.grabLocalX, y: WIN_ORIGIN_Y + st.y + piece.grabLocalY };
          const p = easeOutQuint(clamp((curSec - (act1.boomAt + 0.36)) / Math.max(0.08, grabSec - (act1.boomAt + 0.36)), 0, 1));
          return quadBezier(burstEnd, { x: (burstEnd.x + gw.x) / 2, y: (burstEnd.y + gw.y) / 2 - 70 }, gw, p);
        }
        const st = evalPieceAct1(idx, curSec);
        return { x: WIN_ORIGIN_X + st.x + piece.grabLocalX, y: WIN_ORIGIN_Y + st.y + piece.grabLocalY };
      }
      const p = easeInOutCubic(clamp((curSec - (act1.boomAt + 0.36)) / (act1.tilt3dEnd - (act1.boomAt + 0.36)), 0, 1));
      return cubicBezierPoint(burstEnd, c.patrolMid, { x: lerp(c.patrolMid.x, c.parkPoint.x, 0.55), y: lerp(c.patrolMid.y, c.parkPoint.y, 0.55) }, c.parkPoint, p);
    }
    // S1-6 Rewind Vortex Collapse
    const delaySec = c.swirlDelay * 0.015;
    const dur = Math.max(0.25, act1.rewindCollapseAt - act1.rewindStart - delaySec);
    const rawT = clamp((curSec - (act1.rewindStart + delaySec)) / dur, 0, 1);
    const suction = easeInExpo(rawT) * 0.72 + Math.pow(rawT, 2.4) * 0.28;
    const dx = c.parkPoint.x - SCREEN_CX;
    const dy = c.parkPoint.y - SCREEN_CY;
    const r = Math.hypot(dx, dy) * (1 - suction);
    const theta = Math.atan2(dy, dx) + suction * c.swirlTurns * Math.PI * 2;
    return { x: SCREEN_CX + Math.cos(theta) * r, y: SCREEN_CY + Math.sin(theta) * r };
  };

  // Classic default cursor (S1-3 & S1-6 remerge)
  let showClassic = false;
  let cx = SCREEN_CX;
  let cy = SCREEN_CY;
  let cScale = 1;
  let cRot = 0;
  let chargeP = 0;

  if (t >= act1.cursorEnterStart && t < act1.boomAt) {
    showClassic = true;
    const ent = clamp((t - act1.cursorEnterStart) / (act1.cursorCenterAt - act1.cursorEnterStart), 0, 1);
    const pos = quadBezier({ x: 1680, y: 980 }, { x: 1380, y: 420 }, { x: SCREEN_CX, y: SCREEN_CY }, easeOutQuint(ent));
    cx = pos.x;
    cy = pos.y;
    cScale = lerp(1.0, 2.05, easeOutQuint(ent));
    if (t >= act1.shakeStart) {
      chargeP = clamp((t - act1.shakeStart) / (act1.boomAt - act1.shakeStart), 0, 1);
      const amp = Math.pow(chargeP, 1.7) * 20;
      cx += (random(`a1-cjx-${frame}`) - 0.5) * 2 * amp;
      cy += (random(`a1-cjy-${frame}`) - 0.5) * 2 * amp;
      cRot = Math.sin(t * 60) * 18 * chargeP;
      cScale = 2.05 + Math.pow(chargeP, 2.2) * 0.42;
    }
  } else if (t >= act1.rewindCollapseAt - 0.05) {
    showClassic = true;
    const sp = spring({ frame: Math.round((t - (act1.rewindCollapseAt - 0.05)) * fps), fps, config: SPRINGS.snappyPop });
    cScale = sp * 1.1;
  }

  // Swarm cursors + trails
  const showSwarm = (t >= act1.boomAt && t < act1.tilt3dEnd) || (t >= act1.rewindStart && t <= act1.rewindCollapseAt + 0.06);
  const swarmTrails: CursorTrailItem[] = [];
  const swarmItems: Array<{ spec: (typeof SWARM_CURSORS)[number]; pos: Vec2; rot: number; scale: number; opacity: number }> = [];

  if (showSwarm) {
    const isRewind = t >= act1.rewindStart;
    for (const c of SWARM_CURSORS) {
      const pos = evalSwarmPos(c, t);
      const prev = evalSwarmPos(c, Math.max(act1.boomAt, t - 0.03));
      const vx = pos.x - prev.x;
      const vy = pos.y - prev.y;
      const speed = Math.hypot(vx, vy);
      const natural = clamp(vx * 0.45, -24, 24);
      let rot = natural;
      if (t < act1.boomAt + 0.55) {
        const ut = easeInOutCubic(clamp((t - (act1.boomAt + 0.22)) / 0.33, 0, 1));
        rot = lerp((c.burstAngleRad * 180) / Math.PI + 115, natural, ut);
      } else if (isRewind && speed > 1.5) {
        rot = lerp(natural, (Math.atan2(vy, vx) * 180) / Math.PI + 115, 0.72);
      }
      let opacity = 1;
      let scale = t < act1.boomAt + 0.2 ? easeOutExpo(clamp((t - act1.boomAt) / 0.15, 0, 1)) : 1;
      if (isRewind) {
        const dist = Math.hypot(pos.x - SCREEN_CX, pos.y - SCREEN_CY);
        scale = clamp(dist / 170, 0.24, 1.1);
        opacity = clamp(dist / 40, 0, 1);
      }
      swarmItems.push({ spec: c, pos, rot, scale, opacity });
      if (speed > 1.5 && opacity > 0.05) {
        const pts: Vec2[] = [];
        const steps = isRewind ? 7 : 5;
        for (let s = steps; s >= 0; s--) {
          pts.push(evalSwarmPos(c, Math.max(act1.boomAt, t - s * (isRewind ? 0.032 : 0.025))));
        }
        swarmTrails.push({ id: c.id, color: c.color, points: pts, opacity: clamp(speed / 24, 0.25, 0.9) * opacity, width: isRewind ? 7 : 5 });
      }
    }
  }

  const remergeP = t >= act1.rewindCollapseAt - 0.05 && t <= act1.rewindCollapseAt + 0.3 ? clamp((t - (act1.rewindCollapseAt - 0.05)) / 0.35, 0, 1) : -1;

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.075) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: t >= act1.basePop ? 0.52 : 0.12,
        }}
      />

      <div style={{ position: 'absolute', inset: 0, perspective: 1450, transform: `translate3d(${shakeX}px, ${shakeY}px, 0)` }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformStyle: 'preserve-3d',
            transform: `scale(${camScale}) rotateX(${camRotX}deg) rotateY(${camRotY}deg) rotateZ(${camRotZ}deg)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: WIN_ORIGIN_X,
              top: WIN_ORIGIN_Y,
              width: LXV_WINDOW_WIDTH,
              height: LXV_WINDOW_HEIGHT,
              transform: `scale(${baseSpring})`,
              opacity: (t < act1.basePop ? 0 : clamp(baseSpring * 1.4, 0, 1)) * bgDim,
            }}
          >
            <LxvWindowFrame slotOutlineOpacity={t >= act1.basePop && t < act1.rewindStart ? 0.8 : 0}>
              {LXV_PIECES.map((piece, idx) => {
                const st = evalPieceAct1(idx, t);
                if (st.opacity <= 0.01 || st.scale <= 0.01) return null;
                return (
                  <div
                    key={piece.id}
                    style={{
                      position: 'absolute',
                      left: st.x,
                      top: st.y,
                      width: piece.width,
                      height: piece.height,
                      transform: `rotate(${st.rot}deg) scale(${st.scale})`,
                      transformOrigin: `${piece.grabLocalX}px ${piece.grabLocalY}px`,
                      opacity: st.opacity,
                      zIndex: st.grabbed ? 40 + piece.zOrder : piece.zOrder,
                    }}
                  >
                    {renderLxvPiece(piece.id, frame, 0.78)}
                    {st.grabbed && !piece.isRadialGroup && (
                      <div style={{ position: 'absolute', inset: -2, borderRadius: 10, border: `1.5px solid ${piece.leadColor}`, pointerEvents: 'none' }} />
                    )}
                  </div>
                );
              })}
            </LxvWindowFrame>
          </div>

          {showSwarm && (
            <>
              <CursorTrailLayer trails={swarmTrails} zIndex={55} />
              {swarmItems.map(({ spec, pos, rot, scale, opacity }) => (
                <VectorCursor key={spec.id} variant="neon" color={spec.color} size={spec.size} x={pos.x} y={pos.y} rotation={rot} scale={scale} opacity={opacity} zIndex={65} />
              ))}
            </>
          )}
        </div>
      </div>

      {/* Charge Aura */}
      {chargeP > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: cx + 14,
            top: cy + 18,
            width: 240,
            height: 240,
            transform: `translate(-50%, -50%) scale(${0.45 + chargeP * 1.15})`,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(255,255,255,${0.48 * chargeP}) 0%, rgba(96,205,255,${0.3 * chargeP}) 38%, rgba(168,85,247,${0.18 * chargeP}) 64%, rgba(0,0,0,0) 78%)`,
            pointerEvents: 'none',
            zIndex: 78,
          }}
        />
      )}

      {/* Frame 8.45s Floral Explosion */}
      <BurstExplosionFX localFrame={Math.round((t - act1.boomAt) * 60)} cx={SCREEN_CX} cy={SCREEN_CY} />

      {/* Rewind Convergence Ring */}
      {remergeP >= 0 && (
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 79 }}>
          <circle cx={SCREEN_CX} cy={SCREEN_CY} r={14 + easeOutExpo(remergeP) * 200} fill="none" stroke="#FFF" strokeWidth={Math.max(1, (1 - remergeP) * 8)} strokeOpacity={(1 - remergeP) * 0.85} />
        </svg>
      )}

      {showClassic && <VectorCursor variant="classic" size={34} x={cx} y={cy} rotation={cRot} scale={cScale} zIndex={90} />}
    </div>
  );
};
