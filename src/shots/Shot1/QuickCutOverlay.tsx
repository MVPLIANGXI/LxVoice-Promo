import React from 'react';
import { spring } from 'remotion';
import { CursorTrailLayer } from '../../components/cursors/CursorTrail';
import { VectorCursor } from '../../components/cursors/VectorCursor';
import { MagneticSnapFX } from '../../components/effects/MagneticSnapFX';
import { LxvWindowFrame, LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../../components/lxv-ui/LxvWindowFrame';
import { LxvPieceId, renderLxvPiece } from '../../components/lxv-ui/renderPiece';
import { SHOT1_TIMELINE, SPRINGS, VIDEO_CONFIG } from '../../config/timeline';
import { TOKENS } from '../../config/tokens';
import { Vec2, clamp, easeOutExpo, easeOutQuint, lerp, quadBezier } from '../../utils/math';
import { LXV_PIECES, PIECE_BY_ID, SCREEN_CX, SCREEN_CY } from './layout';

export interface QuickCutOverlayProps {
  frame: number;
}

/** Incoming drag displacement vectors per cut for varied energetic directions */
const CUT_INCOMING_OFFSETS: Record<string, { dx: number; dy: number; bendX: number; bendY: number; rot: number }> = {
  'cut-channels': { dx: -340, dy: 150, bendX: -90, bendY: -110, rot: -6 },
  'cut-inner-ring': { dx: 310, dy: -165, bendX: 105, bendY: 85, rot: 7.5 },
  'cut-controls': { dx: -260, dy: 240, bendX: -120, bendY: 70, rot: -5 },
  'cut-modules': { dx: -290, dy: -210, bendX: 95, bendY: -100, rot: 6.5 },
  'cut-outer-ring': { dx: 340, dy: 145, bendX: 85, bendY: -115, rot: 8 },
};

/**
 * Beat 4 (frames 312–444): 5 crisp hard-cut AE locked-tracking close-ups.
 *
 * Camera Physics:
 * - Each cut pins its colored cursor DEAD CENTER at (960, 540).
 * - The zoomed-in acrylic board (scale ~1.88) + drafting dot grid rocket underneath
 *   in the opposite direction of the cursor's travel, creating thrilling speed!
 * - At `snapOffset`, the component hits its exact slot with elastic overshoot,
 *   luminous magnetic alignment guides, and a crisp cursor release micro-bounce.
 */
export const QuickCutOverlay: React.FC<QuickCutOverlayProps> = ({ frame }) => {
  const cuts = SHOT1_TIMELINE.beat4.cuts;
  const activeCutIndex = cuts.findIndex((c) => frame >= c.startFrame && frame < c.endFrame);
  if (activeCutIndex === -1) {
    return null;
  }

  const cut = cuts[activeCutIndex];
  const localFrame = frame - cut.startFrame;
  const piece = PIECE_BY_ID[cut.pieceId];
  const incoming = CUT_INCOMING_OFFSETS[cut.id] ?? { dx: -280, dy: 140, bendX: -80, bendY: -80, rot: -5 };

  // Evaluate piece position in window-local coordinates for any local frame `lf`
  const evalPiecePosAt = (lf: number): { pos: Vec2; rot: number; scale: number; grabbed: boolean } => {
    const t = clamp(lf / cut.snapOffset, 0, 1);
    const eased = easeOutQuint(t);
    const startPt: Vec2 = { x: piece.x + incoming.dx, y: piece.y + incoming.dy };
    const ctrlPt: Vec2 = {
      x: piece.x + incoming.dx * 0.5 + incoming.bendX,
      y: piece.y + incoming.dy * 0.5 + incoming.bendY,
    };
    const endPt: Vec2 = { x: piece.x, y: piece.y };

    if (lf < cut.snapOffset) {
      return {
        pos: quadBezier(startPt, ctrlPt, endPt, eased),
        rot: lerp(incoming.rot, 0, eased),
        scale: lerp(1.07, 1.03, eased),
        grabbed: true,
      };
    }

    const postSnap = spring({
      frame: lf - cut.snapOffset,
      fps: VIDEO_CONFIG.fps,
      config: SPRINGS.magneticSnap,
    });
    // Crisp magnetic lock micro-punch
    const punchScale = lerp(1.045, 1.0, postSnap);
    return {
      pos: endPt,
      rot: 0,
      scale: punchScale,
      grabbed: false,
    };
  };

  // Evaluate cursor position in window-local coordinates at local frame `lf`
  const evalCursorLocalAt = (lf: number): Vec2 => {
    const pState = evalPiecePosAt(lf);
    const baseTip: Vec2 = {
      x: pState.pos.x + piece.grabLocalX,
      y: pState.pos.y + piece.grabLocalY,
    };
    if (lf <= cut.snapOffset) {
      return baseTip;
    }
    // Crisp subtle recoil after releasing the magnetically snapped piece
    const recoilT = clamp((lf - cut.snapOffset) / 10, 0, 1);
    const recoil = easeOutExpo(recoilT);
    return {
      x: baseTip.x + recoil * 28,
      y: baseTip.y + recoil * 22,
    };
  };

  const currentPiece = evalPiecePosAt(localFrame);
  const currentCursorLocal = evalCursorLocalAt(localFrame);

  // Dynamic zoom punch on hard cut entry + slight kick on magnetic snap
  const cutZoomIn = easeOutExpo(clamp(localFrame / 7, 0, 1));
  const snapKick =
    localFrame >= cut.snapOffset
      ? Math.sin(clamp((localFrame - cut.snapOffset) / 8, 0, 1) * Math.PI) * 0.055
      : 0;
  const zoom = lerp(1.74, 1.92, cutZoomIn) + snapKick;

  // Locked-tracking board translation: pins `currentCursorLocal` to exact screen center (960, 540)
  const boardTranslateX = SCREEN_CX - currentCursorLocal.x * zoom;
  const boardTranslateY = SCREEN_CY - currentCursorLocal.y * zoom;

  // Cursor velocity trail in screen-space (shows motion streak relative to the fast-moving board behind it)
  const trailPoints: Vec2[] = [];
  for (let lag = 7; lag >= 0; lag--) {
    const sampleLf = Math.max(0, localFrame - lag * 0.85);
    const sampleCursor = evalCursorLocalAt(sampleLf);
    trailPoints.push({
      x: SCREEN_CX + (sampleCursor.x - currentCursorLocal.x) * zoom,
      y: SCREEN_CY + (sampleCursor.y - currentCursorLocal.y) * zoom,
    });
  }

  // Pieces already locked before this cut (plus ambient base pieces) stay in their clean final slots
  const futureCutPieceIds = new Set<LxvPieceId>(
    cuts.slice(activeCutIndex + 1).map((c) => c.pieceId),
  );

  // Micro-click squeeze right at snap moment
  const snapDelta = localFrame - cut.snapOffset;
  const cursorPressScale =
    snapDelta >= -2 && snapDelta <= 3 ? 0.86 + Math.abs(snapDelta) * 0.035 : 1.0;

  // Background grid parallax tied directly to board movement so speed sensation is electric
  const gridOffsetX = boardTranslateX % 64;
  const gridOffsetY = boardTranslateY % 64;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: TOKENS.canvasBg,
        overflow: 'hidden',
      }}
    >
      {/* Parallax Precision Drafting Grid Moving Directly With the Locked Camera */}
      <div
        style={{
          position: 'absolute',
          inset: -128,
          transform: `translate3d(${gridOffsetX}px, ${gridOffsetY}px, 0)`,
          backgroundImage: `radial-gradient(circle, rgba(255, 255, 255, 0.14) 1.25px, transparent 1.25px)`,
          backgroundSize: '64px 64px',
          opacity: 0.45,
        }}
      />

      {/* Ambient colored spotlight keyed to the active cursor's hue */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, ${cut.cursorColor}22 0%, rgba(9, 9, 11, 0) 58%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Zoomed-in LXV Acrylic Board Rocketting Underneath the Center-Pinned Cursor */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: LXV_WINDOW_WIDTH,
          height: LXV_WINDOW_HEIGHT,
          transformOrigin: '0px 0px',
          transform: `translate3d(${boardTranslateX}px, ${boardTranslateY}px, 0) scale(${zoom})`,
          willChange: 'transform',
        }}
      >
        <LxvWindowFrame slotOutlineOpacity={0.9} glowOpacity={0.85}>
          {LXV_PIECES.map((item) => {
            if (item.id === cut.pieceId) {
              // The actively dragged & magnetically snapping piece
              return (
                <div
                  key={item.id}
                  style={{
                    position: 'absolute',
                    left: currentPiece.pos.x,
                    top: currentPiece.pos.y,
                    width: item.width,
                    height: item.height,
                    transform: `rotate(${currentPiece.rot}deg) scale(${currentPiece.scale})`,
                    transformOrigin: `${item.grabLocalX}px ${item.grabLocalY}px`,
                    zIndex: 50,
                    filter: currentPiece.grabbed
                      ? `drop-shadow(0 28px 46px rgba(0,0,0,0.78)) drop-shadow(0 0 18px ${cut.cursorColor}44)`
                      : 'none',
                  }}
                >
                  {renderLxvPiece(item.id, frame, 0.85)}
                </div>
              );
            }

            // Already assembled pieces stay cleanly in slot; upcoming pieces appear as subtle ghost placeholders
            const isFuture = futureCutPieceIds.has(item.id);
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  left: item.x,
                  top: item.y,
                  width: item.width,
                  height: item.height,
                  opacity: isFuture ? 0.12 : 0.92,
                  zIndex: item.zOrder,
                }}
              >
                {renderLxvPiece(item.id, frame, 0.6)}
              </div>
            );
          })}

          {/* Magnetic Alignment Crosshairs + Corner Brackets + Lock-In Slot Flash */}
          <MagneticSnapFX
            x={piece.x}
            y={piece.y}
            width={piece.width}
            height={piece.height}
            color={cut.cursorColor}
            localFrame={snapDelta}
          />
        </LxvWindowFrame>
      </div>

      {/* Velocity Trail Behind Center-Pinned Cursor */}
      <CursorTrailLayer
        trails={[
          {
            id: `cut-trail-${cut.id}`,
            color: cut.cursorColor,
            points: trailPoints,
            opacity: 0.92,
            width: 8,
          },
        ]}
        zIndex={75}
      />

      {/* Active Colorful Cursor — PINNED DEAD CENTER (960, 540) */}
      <VectorCursor
        variant="neon"
        color={cut.cursorColor}
        size={46}
        x={SCREEN_CX}
        y={SCREEN_CY}
        scale={cursorPressScale}
        rotation={currentPiece.grabbed ? -6 : 0}
        glowIntensity={1.2}
        zIndex={80}
      />

      {/* Subtle Crisp Editorial Cut Indicator (minimal top-left hairline tag) */}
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
          color: 'rgba(255, 255, 255, 0.65)',
          zIndex: 90,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: cut.cursorColor,
            boxShadow: `0 0 12px ${cut.cursorColor}`,
          }}
        />
        <span>0{activeCutIndex + 1} / 05</span>
        <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>—</span>
        <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{cut.label}</span>
      </div>
    </div>
  );
};
