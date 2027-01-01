import React from 'react';
import { random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CursorTrailItem, CursorTrailLayer } from '../../components/cursors/CursorTrail';
import { VectorCursor } from '../../components/cursors/VectorCursor';
import { BurstExplosionFX } from '../../components/effects/BurstExplosionFX';
import { GlassSheenSweep } from '../../components/effects/GlassSheenSweep';
import { LxvWindowFrame, LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../../components/lxv-ui/LxvWindowFrame';
import { renderLxvPiece } from '../../components/lxv-ui/renderPiece';
import { SHOT1_TIMELINE, SPRINGS } from '../../config/timeline';
import { TOKENS } from '../../config/tokens';
import {
  Vec2,
  clamp,
  easeInOutCubic,
  easeOutExpo,
  easeOutQuint,
  lerp,
  quadBezier,
} from '../../utils/math';
import {
  LXV_PIECES,
  SCREEN_CX,
  SCREEN_CY,
  SWARM_CURSORS,
  WIN_ORIGIN_X,
  WIN_ORIGIN_Y,
  evaluatePieceState,
  evaluateSwarmCursorPos,
} from './layout';
import { QuickCutOverlay } from './QuickCutOverlay';
import { Shot1Audio } from './Shot1Audio';

/**
 * Shot 1: Multi-Cursor Explosion & Collaborative Assembly of LXV Main UI
 * 1920x1080 @ 60fps, 630 frames (10.5 seconds).
 *
 * Beat 1 (0–108):   Dark void click -> acrylic board pops -> 8 UI pieces scatter-pop
 * Beat 2 (108–192): Windows classic cursor glides to center -> close-up + DOF blur -> escalating shake -> Frame 182 floral explosion into 42 neon cursors
 * Beat 3 (192–312): 3D oblique perspective stage -> 42 cursors swoop, grab, and Bezier-drag UI pieces into slots
 * Beat 4 (312–444): 5 crisp hard-cut centered locked-cursor close-ups with magnetic snap highlights
 * Beat 5 (444–552): Time-reversal vortex implosion collapsing all 42 neon cursors back into classic white cursor
 * Beat 6 (552–630): Micro-click -> assembled LXV UI levitates -> diagonal frosted glass sheen -> organic breathing waveform lockup
 */
export const Shot1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beat1, beat2, beat3, beat4, beat5, beat6 } = SHOT1_TIMELINE;

  const isInBeat4 = frame >= beat4.start && frame < beat4.end;

  // =========================================================================
  // 1. BASE ACRYLIC PANEL ENTRANCE & BEAT 6 ELEVATION
  // =========================================================================
  const basePanelSpring =
    frame >= beat1.basePanelPopFrame
      ? spring({
          frame: frame - beat1.basePanelPopFrame,
          fps,
          config: SPRINGS.snappyPop,
        })
      : 0;

  const panelOpacity = frame < beat1.basePanelPopFrame ? 0 : clamp(basePanelSpring * 1.4, 0, 1);

  // Beat 6: gentle levitation after micro-click
  const finalFloatSpring =
    frame >= beat6.floatStartFrame
      ? spring({
          frame: frame - beat6.floatStartFrame,
          fps,
          config: SPRINGS.panelFloat,
        })
      : 0;

  // Diagonal frosted-glass specular sheen sweep progress
  const sheenProgress =
    frame >= beat6.glassSheenStart && frame <= beat6.glassSheenEnd
      ? (frame - beat6.glassSheenStart) / (beat6.glassSheenEnd - beat6.glassSheenStart)
      : 0;

  // =========================================================================
  // 2. CAMERA RIG (Zoom, 3D Oblique Perspective, Shallow DOF, Micro-Shake)
  // =========================================================================
  let camScale = 1.0;
  let camRotX = 0;
  let camRotY = 0;
  let camRotZ = 0;
  let camTranslateY = 0;
  let bgBlurPx = 0;
  let bgDimOpacity = 1.0;
  let shakeX = 0;
  let shakeY = 0;

  // Beat 2: Push in close-up on default cursor + shallow DOF blur on background UI
  if (frame >= beat2.start && frame < beat2.end) {
    const zoomInT = easeInOutCubic(clamp((frame - beat2.start) / 30, 0, 1));
    const postBoomPullT =
      frame >= beat2.boomFrame ? easeOutExpo(clamp((frame - beat2.boomFrame) / 14, 0, 1)) : 0;

    camScale = lerp(1.0, 2.25, zoomInT) - postBoomPullT * 0.45;
    bgBlurPx = lerp(0, 5.0, zoomInT) * (1 - postBoomPullT);
    bgDimOpacity = lerp(1.0, 0.42, zoomInT) + postBoomPullT * 0.46;

    // Escalating micro camera shake during charge (frames 140..182)
    if (frame >= beat2.shakeStart && frame < beat2.boomFrame) {
      const chargeP = clamp((frame - beat2.shakeStart) / (beat2.boomFrame - beat2.shakeStart), 0, 1);
      const amp = Math.pow(chargeP, 2.1) * 10;
      shakeX = (random(`cam-sx-${frame}`) - 0.5) * 2 * amp;
      shakeY = (random(`cam-sy-${frame}`) - 0.5) * 2 * amp;
    }

    // Impact recoil punch right at frame 182..190
    if (frame >= beat2.boomFrame && frame < beat2.boomFrame + 8) {
      const punch = 1 - (frame - beat2.boomFrame) / 8;
      shakeX += (random(`boom-sx-${frame}`) - 0.5) * 26 * punch;
      shakeY += (random(`boom-sy-${frame}`) - 0.5) * 26 * punch;
    }
  }

  // Beat 3: Dramatic 3D Oblique Perspective Stage with slow cinematic orbital parallax
  if (frame >= beat3.start && frame < beat3.end) {
    const tiltIn = easeOutExpo(clamp((frame - beat3.cameraTiltStart) / 26, 0, 1));
    const drift = (frame - beat3.start) / (beat3.end - beat3.start);
    camScale = lerp(1.2, 0.88, tiltIn) + drift * 0.04;
    camRotX = lerp(0, 24, tiltIn) - drift * 4;
    camRotY = lerp(0, -18, tiltIn) + drift * 7;
    camRotZ = lerp(0, 6.5, tiltIn) - drift * 2.2;
  }

  // Beat 5: Snap straight front-facing + inward suction pull during rewind collapse
  if (frame >= beat5.start && frame < beat6.start) {
    const settle = easeOutExpo(clamp((frame - beat5.start) / 20, 0, 1));
    const suckP = clamp((frame - beat5.start) / (beat5.collapseEndFrame - beat5.start), 0, 1);
    const collapseRebound =
      frame >= beat5.collapseEndFrame
        ? spring({
            frame: frame - beat5.collapseEndFrame,
            fps,
            config: SPRINGS.snappyPop,
          })
        : 0;
    camScale = lerp(1.06, 0.94, settle * 0.45 + suckP * 0.55) + collapseRebound * 0.05;
  }

  // Beat 6: Clean composed hero float
  if (frame >= beat6.start) {
    camScale = lerp(0.99, 1.022, finalFloatSpring);
    camTranslateY = lerp(0, -8, finalFloatSpring);
  }

  // =========================================================================
  // 3. CLASSIC WINDOWS DEFAULT CURSOR (Beat 2 & Beat 5/6)
  // =========================================================================
  let showClassicCursor = false;
  let classicX = SCREEN_CX;
  let classicY = SCREEN_CY;
  let classicScale = 1.0;
  let classicRot = 0;
  let classicGlow = 0.7;
  let chargeAuraProgress = 0;

  // Beat 2: Enter from bottom-right edge -> Center -> Escalating tremor -> Vanish at boomFrame
  if (frame >= beat2.cursorEnterStart && frame < beat2.boomFrame) {
    showClassicCursor = true;
    const enterT = clamp(
      (frame - beat2.cursorEnterStart) / (beat2.cursorCenterFrame - beat2.cursorEnterStart),
      0,
      1,
    );
    const pos = quadBezier(
      { x: 1680, y: 980 },
      { x: 1380, y: 420 },
      { x: SCREEN_CX, y: SCREEN_CY },
      easeOutQuint(enterT),
    );
    classicX = pos.x;
    classicY = pos.y;
    classicScale = lerp(1.0, 2.05, easeOutQuint(enterT));

    if (frame >= beat2.shakeStart) {
      const p = clamp((frame - beat2.shakeStart) / (beat2.shakeEnd - beat2.shakeStart), 0, 1);
      chargeAuraProgress = p;
      // Accelerating multi-frequency jitter + deterministic micro-impulses
      const freq = 0.9 + p * 2.1;
      const amp = Math.pow(p, 1.7) * 20;
      const jitterX =
        Math.sin(frame * freq * 2.3) * amp * 0.65 + (random(`cjx-${frame}`) - 0.5) * amp * 1.4;
      const jitterY =
        Math.cos(frame * freq * 2.9) * amp * 0.65 + (random(`cjy-${frame}`) - 0.5) * amp * 1.4;
      classicX += jitterX;
      classicY += jitterY;
      classicRot = Math.sin(frame * freq * 3.1) * 18 * p;
      classicScale = 2.05 + Math.pow(p, 2.2) * 0.45;
      classicGlow = 0.8 + p * 2.2;
    }
  }

  // Beat 5/6: Remerge into classic default white cursor at frame 540 -> micro-click at 560 -> gracefully rest
  let clickRippleP = -1;
  if (frame >= beat5.remergeFlashFrame) {
    showClassicCursor = true;
    const emergeSpring = spring({
      frame: frame - beat5.remergeFlashFrame,
      fps,
      config: SPRINGS.snappyPop,
    });

    // Glide slightly from exact center to center-right of the Voice Ring to perform micro-click
    const poiseT = easeInOutCubic(clamp((frame - beat5.remergeFlashFrame) / 18, 0, 1));
    const restT = easeInOutCubic(clamp((frame - (beat6.finalClickFrame + 14)) / 36, 0, 1));

    const clickTarget: Vec2 = { x: SCREEN_CX + 180, y: SCREEN_CY + 12 };
    const restTarget: Vec2 = { x: SCREEN_CX + 415, y: SCREEN_CY + 140 };

    if (frame < beat6.finalClickFrame + 14) {
      classicX = lerp(SCREEN_CX, clickTarget.x, poiseT);
      classicY = lerp(SCREEN_CY, clickTarget.y, poiseT);
    } else {
      classicX = lerp(clickTarget.x, restTarget.x, restT);
      classicY = lerp(clickTarget.y, restTarget.y, restT);
    }

    // Crisp micro-click squeeze at frame 560
    const clickDelta = frame - beat6.finalClickFrame;
    const clickSqueeze =
      clickDelta >= 0 && clickDelta <= 7
        ? 1 - Math.sin((clickDelta / 7) * Math.PI) * 0.22
        : 1.0;

    classicScale = emergeSpring * lerp(1.35, 1.0, poiseT) * clickSqueeze;
    classicGlow = 0.9;

    if (clickDelta >= 0 && clickDelta <= 22) {
      clickRippleP = clickDelta / 22;
    }
  }

  // =========================================================================
  // 4. 42 COLORFUL SWARM CURSORS + TRAILS (Beat 2 tail, Beat 3, Beat 5)
  // =========================================================================
  const showSwarmCursors =
    (frame >= beat2.boomFrame && frame < beat4.start) ||
    (frame >= beat5.start && frame <= beat5.collapseEndFrame + 3);

  const swarmTrails: CursorTrailItem[] = [];
  const swarmRendered: Array<{
    spec: (typeof SWARM_CURSORS)[number];
    pos: Vec2;
    rot: number;
    scale: number;
    opacity: number;
  }> = [];

  if (showSwarmCursors) {
    const isRewind = frame >= beat5.start;
    const trailSteps = isRewind ? 9 : 7;
    const trailStepSize = isRewind ? 1.5 : 1.15;

    for (const c of SWARM_CURSORS) {
      const pos = evaluateSwarmCursorPos(c, frame);
      const prev = evaluateSwarmCursorPos(c, Math.max(beat2.boomFrame, frame - 1.5));
      const vx = pos.x - prev.x;
      const vy = pos.y - prev.y;
      const speed = Math.hypot(vx, vy);
      // Tilt into radial petal direction during floral burst, then smoothly untwist for UI dragging
      const naturalTilt = clamp(vx * 0.45, -24, 24);
      const velocityAngleDeg = (Math.atan2(vy, vx) * 180) / Math.PI + 115;
      let rot = naturalTilt;
      if (frame < 216) {
        const untwistT = easeInOutCubic(clamp((frame - 196) / 20, 0, 1));
        const burstPetalDeg = (c.burstAngleRad * 180) / Math.PI + 115;
        rot = lerp(burstPetalDeg, naturalTilt, untwistT);
      } else if (isRewind && speed > 2) {
        const swirlBlend = easeOutQuint(clamp((frame - beat5.start) / 14, 0, 1));
        rot = lerp(naturalTilt, velocityAngleDeg, swirlBlend * 0.72);
      }

      let scale = 1.0;
      let opacity = 1.0;
      if (frame < beat2.boomFrame + 12) {
        scale = easeOutExpo(clamp((frame - beat2.boomFrame) / 8, 0, 1));
      }
      if (isRewind) {
        const distToCenter = Math.hypot(pos.x - SCREEN_CX, pos.y - SCREEN_CY);
        scale = clamp(distToCenter / 180, 0.25, 1.12);
        opacity = clamp(distToCenter / 42, 0, 1);
      }

      swarmRendered.push({ spec: c, pos, rot, scale, opacity });

      if (speed > 1.5 && opacity > 0.05) {
        const pts: Vec2[] = [];
        for (let s = trailSteps; s >= 0; s--) {
          const sf = Math.max(beat2.boomFrame, frame - s * trailStepSize);
          pts.push(evaluateSwarmCursorPos(c, sf));
        }
        swarmTrails.push({
          id: c.id,
          color: c.color,
          points: pts,
          opacity: clamp(speed / 28, 0.25, 0.9) * opacity,
          width: isRewind ? 7.5 : c.assignedPieceId ? 6.5 : 4.5,
        });
      }
    }
  }

  // Beat 5 remerge convergence flash right as all 42 cursors fuse into classic white cursor
  const remergeLocal = frame - beat5.remergeFlashFrame;
  const showRemergeFlash = remergeLocal >= 0 && remergeLocal <= 18;
  const remergeP = showRemergeFlash ? clamp(remergeLocal / 18, 0, 1) : 0;

  // Frame 182–186 full-stage RGB chromatic aberration shift
  const boomDelta = frame - beat2.boomFrame;
  const isAberrationWindow = boomDelta >= 0 && boomDelta < beat2.aberrationFrames;

  // Live breathing waveform intensity (softly alive during Beat 6 hero hold)
  const liveIntensity =
    frame >= beat6.start
      ? 0.55 + 0.45 * easeOutQuint(clamp((frame - beat6.start) / 20, 0, 1))
      : 0.72;

  // Blueprint slot outlines visible during Beat 1 scatter & Beat 3 assembly
  const slotOutlineOpacity =
    frame >= beat1.basePanelPopFrame && frame < beat4.start
      ? clamp(1 - (frame - 285) / 22, 0, 0.85)
      : 0;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: TOKENS.canvasBg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
      }}
    >
      {/* Frame-Synced Procedural WAV Sound Effects */}
      <Shot1Audio />

      {/* Beat 4 Hard-Cut Locked-Cursor Close-Ups */}
      {isInBeat4 ? (
        <QuickCutOverlay frame={frame} />
      ) : (
        <>
          {/* Deep Obsidian Studio Background + Subtle Radial Ambient Glow + Micro Dot Grid */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse 72% 68% at 50% 48%, rgba(30, 38, 52, 0.42) 0%, rgba(14, 15, 20, 0.78) 54%, #09090B 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle, rgba(255, 255, 255, 0.085) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              opacity: frame >= beat1.basePanelPopFrame ? 0.55 : 0.18,
            }}
          />

          {/* 3D Perspective Stage Container */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              perspective: 1450,
              perspectiveOrigin: '50% 50%',
              transform: `translate3d(${shakeX}px, ${shakeY}px, 0)`,
              filter: isAberrationWindow
                ? `contrast(1.16) saturate(1.25) blur(${(beat2.aberrationFrames - boomDelta) * 0.65}px)`
                : 'none',
            }}
          >
            {/* Camera Transform Rig */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transformStyle: 'preserve-3d',
                transformOrigin: '50% 50%',
                transform: `translate3d(0, ${camTranslateY}px, 0) scale(${camScale}) rotateX(${camRotX}deg) rotateY(${camRotY}deg) rotateZ(${camRotZ}deg)`,
                willChange: 'transform',
              }}
            >
              {/* Frosted Acrylic LXV Window + Scattered/Assembling UI Pieces */}
              <div
                style={{
                  position: 'absolute',
                  left: WIN_ORIGIN_X,
                  top: WIN_ORIGIN_Y,
                  width: LXV_WINDOW_WIDTH,
                  height: LXV_WINDOW_HEIGHT,
                  transform: `scale(${basePanelSpring})`,
                  transformOrigin: '50% 50%',
                  opacity: panelOpacity * bgDimOpacity,
                  filter: bgBlurPx > 0.1 ? `blur(${bgBlurPx.toFixed(1)}px)` : 'none',
                }}
              >
                <LxvWindowFrame
                  slotOutlineOpacity={slotOutlineOpacity}
                  elevationProgress={finalFloatSpring}
                  glowOpacity={frame >= beat6.start ? 1.0 : 0.55}
                >
                  {LXV_PIECES.map((piece) => {
                    // From Beat 5 onward, every UI piece is cleanly snapped in its final slot
                    const isAssembled = frame >= beat5.start;
                    const st = isAssembled
                      ? {
                          x: piece.x,
                          y: piece.y,
                          rotation: 0,
                          scale: 1,
                          opacity: 1,
                          isGrabbed: false,
                          elevation: 0,
                        }
                      : evaluatePieceState(piece, frame);

                    if (st.opacity <= 0.01 || st.scale <= 0.01) {
                      return null;
                    }

                    return (
                      <div
                        key={piece.id}
                        style={{
                          position: 'absolute',
                          left: st.x,
                          top: st.y,
                          width: piece.width,
                          height: piece.height,
                          transform: `rotate(${st.rotation}deg) scale(${st.scale})`,
                          transformOrigin: `${piece.grabLocalX}px ${piece.grabLocalY}px`,
                          opacity: st.opacity,
                          zIndex: st.isGrabbed ? 40 + piece.zOrder : piece.zOrder,
                          filter:
                            bgBlurPx <= 0.1 && st.elevation > 0.05
                              ? `drop-shadow(0 ${Math.round(14 + st.elevation * 22)}px ${Math.round(
                                  24 + st.elevation * 28,
                                )}px rgba(0, 0, 0, ${0.42 + st.elevation * 0.3}))`
                              : 'none',
                          willChange: 'transform, opacity',
                        }}
                      >
                        {renderLxvPiece(piece.id, frame, liveIntensity)}

                        {/* Subtle luminous border pulse while a colorful cursor grips a rectangular pane */}
                        {st.isGrabbed && !piece.isRadialGroup && (
                          <div
                            style={{
                              position: 'absolute',
                              inset: -2,
                              borderRadius: 10,
                              border: `1.5px solid ${piece.leadColor}`,
                              boxShadow: `0 0 18px ${piece.leadColor}66`,
                              pointerEvents: 'none',
                            }}
                          />
                        )}
                      </div>
                    );
                  })}

                  {/* Diagonal Frosted-Glass Specular Sheen in Beat 6 */}
                  <GlassSheenSweep progress={sheenProgress} />
                </LxvWindowFrame>
              </div>

              {/* Luminous Vector Trails + 42 Colorful Burst Cursors (inside 3D stage so they obey perspective!) */}
              {showSwarmCursors && (
                <>
                  <CursorTrailLayer trails={swarmTrails} zIndex={55} />
                  {swarmRendered.map(({ spec, pos, rot, scale, opacity }) => (
                    <VectorCursor
                      key={spec.id}
                      variant="neon"
                      color={spec.color}
                      size={spec.size}
                      x={pos.x}
                      y={pos.y}
                      rotation={rot}
                      scale={scale}
                      opacity={opacity}
                      glowIntensity={1.05}
                      zIndex={spec.assignedPieceId ? 75 : 65}
                    />
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Beat 2: Charge Energy Halo Behind Trembling Default Cursor */}
          {chargeAuraProgress > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: classicX + 14,
                top: classicY + 18,
                width: 240,
                height: 240,
                transform: `translate(-50%, -50%) scale(${0.45 + chargeAuraProgress * 1.15})`,
                borderRadius: '50%',
                background: `radial-gradient(circle, rgba(255,255,255,${
                  0.45 * chargeAuraProgress
                }) 0%, rgba(96,205,255,${0.28 * chargeAuraProgress}) 35%, rgba(168,85,247,${
                  0.18 * chargeAuraProgress
                }) 62%, rgba(0,0,0,0) 78%)`,
                pointerEvents: 'none',
                zIndex: 78,
              }}
            />
          )}

          {/* Beat 2: Frame 182 Floral Explosion & RGB Chromatic Aberration FX */}
          <BurstExplosionFX localFrame={frame - beat2.boomFrame} cx={SCREEN_CX} cy={SCREEN_CY} />

          {/* Beat 5: Black-Hole Implosion Convergence Ring Flash */}
          {showRemergeFlash && (
            <svg
              width={1920}
              height={1080}
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 79 }}
            >
              <circle
                cx={SCREEN_CX}
                cy={SCREEN_CY}
                r={14 + easeOutExpo(remergeP) * 190}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={Math.max(1, (1 - remergeP) * 8)}
                strokeOpacity={(1 - remergeP) * 0.85}
              />
              <circle
                cx={SCREEN_CX}
                cy={SCREEN_CY}
                r={8 + easeOutExpo(remergeP) * 115}
                fill="none"
                stroke={TOKENS.accentBlue}
                strokeWidth={Math.max(1, (1 - remergeP) * 4)}
                strokeOpacity={(1 - remergeP) * 0.7}
              />
            </svg>
          )}

          {/* Beat 6: Micro-Click Delicate Expanding Ripple Ring */}
          {clickRippleP >= 0 && (
            <svg
              width={1920}
              height={1080}
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 82 }}
            >
              <circle
                cx={SCREEN_CX + 180}
                cy={SCREEN_CY + 12}
                r={6 + easeOutExpo(clickRippleP) * 64}
                fill="none"
                stroke={TOKENS.accentBlue}
                strokeWidth={Math.max(1, (1 - clickRippleP) * 3)}
                strokeOpacity={(1 - clickRippleP) * 0.85}
              />
            </svg>
          )}

          {/* Classic Windows Default White/Black Cursor (Beat 2 & Beat 5/6) */}
          {showClassicCursor && (
            <VectorCursor
              variant="classic"
              size={34}
              x={classicX}
              y={classicY}
              rotation={classicRot}
              scale={classicScale}
              glowIntensity={classicGlow}
              zIndex={90}
            />
          )}
        </>
      )}
    </div>
  );
};
