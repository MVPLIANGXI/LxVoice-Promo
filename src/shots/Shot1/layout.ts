import { random, spring } from 'remotion';
import { LxvPieceId } from '../../components/lxv-ui/renderPiece';
import { LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../../components/lxv-ui/LxvWindowFrame';
import { SHOT1_TIMELINE, SPRINGS, VIDEO_CONFIG } from '../../config/timeline';
import { TOKENS } from '../../config/tokens';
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
  randRange,
} from '../../utils/math';

export const WIN_ORIGIN_X = (VIDEO_CONFIG.width - LXV_WINDOW_WIDTH) / 2; // 320
export const WIN_ORIGIN_Y = (VIDEO_CONFIG.height - LXV_WINDOW_HEIGHT) / 2; // 180
export const SCREEN_CX = VIDEO_CONFIG.width / 2; // 960
export const SCREEN_CY = VIDEO_CONFIG.height / 2; // 540

export interface LxvPieceSpec {
  id: LxvPieceId;
  /** Exact target slot inside 1280 x 720 Lxvoice window */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Grab anchor inside piece local coordinates where cursor tip binds */
  grabLocalX: number;
  grabLocalY: number;
  /** Scattered offset from target slot in Beat 1–2 */
  scatterDx: number;
  scatterDy: number;
  scatterRot: number;
  scatterScale: number;
  /** Frame when piece pops into scattered state */
  popFrame: number;
  /** Lead cursor color matching Beat 4 featured cuts where applicable */
  leadColor: string;
  /** Timing inside Beat 3 */
  grabFrame: number;
  dragStartFrame: number;
  dragEndFrame: number;
  /** Curve bow offset for Bezier drag trajectory */
  arcBendX: number;
  arcBendY: number;
  zOrder: number;
  /** True for non-rectangular circular ring groups so grab highlight stays subtle */
  isRadialGroup?: boolean;
}

const POP = SHOT1_TIMELINE.beat1.piecePopFrames;

export const LXV_PIECES: LxvPieceSpec[] = [
  {
    id: 'titleBar',
    x: 0,
    y: 0,
    width: 1280,
    height: 44,
    grabLocalX: 380,
    grabLocalY: 22,
    scatterDx: randRange('sc-dx-title', -70, 70),
    scatterDy: -110 - randRange('sc-dy-title', 0, 22),
    scatterRot: randRange('sc-rot-title', -2.8, -1.4),
    scatterScale: 0.94,
    popFrame: POP[0],
    leadColor: '#38BDF8',
    grabFrame: 210,
    dragStartFrame: 222,
    dragEndFrame: 282,
    arcBendX: -120,
    arcBendY: -125,
    zOrder: 16,
  },
  {
    id: 'serverHeader',
    x: 0,
    y: 44,
    width: 296,
    height: 80,
    grabLocalX: 148,
    grabLocalY: 40,
    scatterDx: -205 - randRange('sc-dx-sh', 0, 35),
    scatterDy: -90 - randRange('sc-dy-sh', 0, 28),
    scatterRot: randRange('sc-rot-sh', -9.5, -5.0),
    scatterScale: 0.95,
    popFrame: POP[1],
    leadColor: '#E879F9',
    grabFrame: 213,
    dragStartFrame: 226,
    dragEndFrame: 286,
    arcBendX: -155,
    arcBendY: 36,
    zOrder: 14,
  },
  {
    id: 'channelList',
    x: 0,
    y: 124,
    width: 296,
    height: 596,
    grabLocalX: 152,
    grabLocalY: 168,
    scatterDx: -230 - randRange('sc-dx-ch', 0, 28),
    scatterDy: 42 + randRange('sc-dy-ch', 0, 38),
    scatterRot: randRange('sc-rot-ch', -6.8, -3.5),
    scatterScale: 0.92,
    popFrame: POP[2],
    leadColor: '#22D3EE', // Matches Beat 4 Cut 1
    grabFrame: 216,
    dragStartFrame: 230,
    dragEndFrame: 294,
    arcBendX: -140,
    arcBendY: -85,
    zOrder: 12,
  },
  {
    id: 'moduleRail',
    x: 296,
    y: 44,
    width: 64,
    height: 676,
    grabLocalX: 32,
    grabLocalY: 56,
    scatterDx: -96 + randRange('sc-dx-mod', -20, 20),
    scatterDy: 140 + randRange('sc-dy-mod', 0, 30),
    scatterRot: randRange('sc-rot-mod', 4.5, 8.2),
    scatterScale: 0.94,
    popFrame: POP[3],
    leadColor: '#A855F7', // Matches Beat 4 Cut 4
    grabFrame: 219,
    dragStartFrame: 234,
    dragEndFrame: 298,
    arcBendX: 90,
    arcBendY: 110,
    zOrder: 13,
  },
  {
    id: 'boardHeader',
    x: 360,
    y: 44,
    width: 920,
    height: 44,
    grabLocalX: 260,
    grabLocalY: 22,
    scatterDx: 150 + randRange('sc-dx-bh', 0, 45),
    scatterDy: -95 - randRange('sc-dy-bh', 0, 25),
    scatterRot: randRange('sc-rot-bh', 2.4, 5.2),
    scatterScale: 0.95,
    popFrame: POP[4],
    leadColor: '#A3E635',
    grabFrame: 215,
    dragStartFrame: 228,
    dragEndFrame: 288,
    arcBendX: 115,
    arcBendY: -105,
    zOrder: 15,
  },
  {
    id: 'voiceRingInner',
    x: 630,
    y: 160,
    width: 380,
    height: 380,
    grabLocalX: 190,
    grabLocalY: 190,
    scatterDx: -25 + randRange('sc-dx-rin', -15, 15),
    scatterDy: -48 + randRange('sc-dy-rin', -15, 15),
    scatterRot: randRange('sc-rot-rin', -7, -3.5),
    scatterScale: 0.92,
    popFrame: POP[5],
    leadColor: '#F59E0B', // Matches Beat 4 Cut 2
    grabFrame: 221,
    dragStartFrame: 236,
    dragEndFrame: 300,
    arcBendX: -95,
    arcBendY: -75,
    zOrder: 18,
    isRadialGroup: true,
  },
  {
    id: 'voiceRingOuter',
    x: 540,
    y: 76,
    width: 560,
    height: 548,
    grabLocalX: 110,
    grabLocalY: 175,
    scatterDx: 235 + randRange('sc-dx-rout', 0, 30),
    scatterDy: 55 + randRange('sc-dy-rout', 0, 25),
    scatterRot: randRange('sc-rot-rout', 6.5, 11.5),
    scatterScale: 0.91,
    popFrame: POP[6],
    leadColor: '#4ADE80', // Matches Beat 4 Cut 5
    grabFrame: 223,
    dragStartFrame: 239,
    dragEndFrame: 303,
    arcBendX: 175,
    arcBendY: 105,
    zOrder: 17,
    isRadialGroup: true,
  },
  {
    id: 'voiceControlBar',
    x: 657,
    y: 640,
    width: 326,
    height: 52,
    grabLocalX: 163,
    grabLocalY: 26,
    scatterDx: randRange('sc-dx-bar', -85, 85),
    scatterDy: 148 + randRange('sc-dy-bar', 0, 30),
    scatterRot: randRange('sc-rot-bar', -6.2, -3.0),
    scatterScale: 0.96,
    popFrame: POP[7],
    leadColor: '#F43F5E', // Matches Beat 4 Cut 3
    grabFrame: 226,
    dragStartFrame: 242,
    dragEndFrame: 306,
    arcBendX: -135,
    arcBendY: 115,
    zOrder: 20,
  },
];

export const PIECE_BY_ID: Record<LxvPieceId, LxvPieceSpec> = LXV_PIECES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<LxvPieceId, LxvPieceSpec>,
);

export interface PieceFrameState {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  isGrabbed: boolean;
  elevation: number;
}

/**
 * Pure deterministic evaluator for each UI piece's transform in window-local coordinates.
 */
export function evaluatePieceState(piece: LxvPieceSpec, frame: number): PieceFrameState {
  if (frame < piece.popFrame) {
    return {
      x: piece.x + piece.scatterDx,
      y: piece.y + piece.scatterDy,
      rotation: piece.scatterRot,
      scale: 0,
      opacity: 0,
      isGrabbed: false,
      elevation: 0,
    };
  }

  const popSpring = spring({
    frame: frame - piece.popFrame,
    fps: VIDEO_CONFIG.fps,
    config: SPRINGS.snappyPop,
  });

  const floatPhase = frame * 0.045 + random(`float-ph-${piece.id}`) * Math.PI * 2;
  const idleDriftX = Math.sin(floatPhase) * 6;
  const idleDriftY = Math.cos(floatPhase * 0.8) * 5;

  const startPos: Vec2 = {
    x: piece.x + piece.scatterDx + idleDriftX,
    y: piece.y + piece.scatterDy + idleDriftY,
  };

  if (frame < piece.grabFrame) {
    return {
      x: startPos.x,
      y: startPos.y,
      rotation: piece.scatterRot + Math.sin(floatPhase * 0.7) * 0.6,
      scale: popSpring * piece.scatterScale,
      opacity: clamp(popSpring * 1.25, 0, 1),
      isGrabbed: false,
      elevation: 0.35,
    };
  }

  const grabPhase = piece.grabFrame * 0.045 + random(`float-ph-${piece.id}`) * Math.PI * 2;
  const grabOrigin: Vec2 = {
    x: piece.x + piece.scatterDx + Math.sin(grabPhase) * 6,
    y: piece.y + piece.scatterDy + Math.cos(grabPhase * 0.8) * 5,
  };

  const liftIn = clamp((frame - piece.grabFrame) / 8, 0, 1);
  const dragT = clamp(
    (frame - piece.dragStartFrame) / (piece.dragEndFrame - piece.dragStartFrame),
    0,
    1,
  );
  const easedDrag = easeInOutCubic(dragT);

  const midCtrl: Vec2 = {
    x: (grabOrigin.x + piece.x) / 2 + piece.arcBendX,
    y: (grabOrigin.y + piece.y) / 2 + piece.arcBendY,
  };
  const pos = quadBezier(grabOrigin, midCtrl, { x: piece.x, y: piece.y }, easedDrag);

  const settleSpring =
    frame >= piece.dragEndFrame
      ? spring({
          frame: frame - piece.dragEndFrame,
          fps: VIDEO_CONFIG.fps,
          config: SPRINGS.magneticSnap,
        })
      : 0;

  const isGrabbed = frame >= piece.grabFrame && frame < piece.dragEndFrame;
  const liftScale = isGrabbed
    ? lerp(piece.scatterScale, 1.055, easeOutQuint(liftIn))
    : lerp(1.04, 1.0, settleSpring);

  const rotation = lerp(piece.scatterRot, 0, easeOutQuint(dragT));
  const elevation = isGrabbed ? 1.0 : lerp(0.8, 0, settleSpring);

  return {
    x: pos.x,
    y: pos.y,
    rotation,
    scale: liftScale,
    opacity: 1,
    isGrabbed,
    elevation,
  };
}

export interface SwarmCursorSpec {
  id: string;
  index: number;
  color: string;
  size: number;
  burstAngleRad: number;
  burstRadius: number;
  parkPoint: Vec2;
  swirlTurns: number;
  swirlDelay: number;
  assignedPieceId?: LxvPieceId;
  patrolMid: Vec2;
}

export const TOTAL_BURST_CURSORS = 42;

export const SWARM_CURSORS: SwarmCursorSpec[] = Array.from(
  { length: TOTAL_BURST_CURSORS },
  (_, index) => {
    const piece = index < LXV_PIECES.length ? LXV_PIECES[index] : undefined;
    const baseAngleDeg = (index * 360) / TOTAL_BURST_CURSORS + randRange(`ang-jit-${index}`, -4.5, 4.5);
    const burstAngleRad = (baseAngleDeg * Math.PI) / 180;
    const ringLayer = index % 3;
    const burstRadius =
      (ringLayer === 0 ? 340 : ringLayer === 1 ? 560 : 770) + randRange(`rad-jit-${index}`, -45, 55);

    const parkAngle = burstAngleRad + randRange(`park-a-${index}`, -0.35, 0.35);
    const parkRx = 620 + randRange(`park-rx-${index}`, -90, 220);
    const parkRy = 380 + randRange(`park-ry-${index}`, -60, 120);
    const parkPoint: Vec2 = {
      x: clamp(SCREEN_CX + Math.cos(parkAngle) * parkRx, 70, 1850),
      y: clamp(SCREEN_CY + Math.sin(parkAngle) * parkRy, 60, 1020),
    };

    const patrolMid: Vec2 = {
      x: SCREEN_CX + Math.cos(burstAngleRad + 0.7) * (burstRadius * 0.78),
      y: SCREEN_CY + Math.sin(burstAngleRad + 0.7) * (burstRadius * 0.58),
    };

    return {
      id: `cursor-${index}`,
      index,
      color: piece ? piece.leadColor : TOKENS.cursorPalette[index % TOKENS.cursorPalette.length],
      size: piece ? 36 : Math.round(randRange(`c-size-${index}`, 24, 34)),
      burstAngleRad,
      burstRadius,
      parkPoint,
      swirlTurns: randRange(`swirl-t-${index}`, 1.25, 2.2),
      swirlDelay: randRange(`swirl-d-${index}`, 0, 16),
      assignedPieceId: piece?.id,
      patrolMid,
    };
  },
);

export function evaluateSwarmCursorPos(cursor: SwarmCursorSpec, frame: number): Vec2 {
  const { boomFrame } = SHOT1_TIMELINE.beat2;
  const { start: beat5Start, collapseEndFrame } = SHOT1_TIMELINE.beat5;

  if (frame <= boomFrame) {
    return { x: SCREEN_CX, y: SCREEN_CY };
  }

  const burstEnd: Vec2 = {
    x: SCREEN_CX + Math.cos(cursor.burstAngleRad) * cursor.burstRadius,
    y: SCREEN_CY + Math.sin(cursor.burstAngleRad) * cursor.burstRadius * 0.74,
  };

  if (frame < 204) {
    const t = clamp((frame - boomFrame) / (204 - boomFrame), 0, 1);
    const e = easeOutExpo(t);
    const curl = (1 - e) * 0.22;
    const ang = cursor.burstAngleRad - curl;
    const r = cursor.burstRadius * e;
    return {
      x: SCREEN_CX + Math.cos(ang) * r,
      y: SCREEN_CY + Math.sin(ang) * r * 0.74,
    };
  }

  if (frame < beat5Start) {
    if (cursor.assignedPieceId) {
      const piece = PIECE_BY_ID[cursor.assignedPieceId];
      if (frame < piece.grabFrame) {
        const pieceAtGrab = evaluatePieceState(piece, piece.grabFrame);
        const grabWorld: Vec2 = {
          x: WIN_ORIGIN_X + pieceAtGrab.x + piece.grabLocalX,
          y: WIN_ORIGIN_Y + pieceAtGrab.y + piece.grabLocalY,
        };
        const t = clamp((frame - 204) / Math.max(1, piece.grabFrame - 204), 0, 1);
        const ctrl: Vec2 = {
          x: (burstEnd.x + grabWorld.x) / 2 + Math.cos(cursor.burstAngleRad) * 90,
          y: (burstEnd.y + grabWorld.y) / 2 - 80,
        };
        return quadBezier(burstEnd, ctrl, grabWorld, easeOutQuint(t));
      }

      if (frame <= piece.dragEndFrame + 6) {
        const st = evaluatePieceState(piece, frame);
        return {
          x: WIN_ORIGIN_X + st.x + piece.grabLocalX,
          y: WIN_ORIGIN_Y + st.y + piece.grabLocalY,
        };
      }

      const targetWorld: Vec2 = {
        x: WIN_ORIGIN_X + piece.x + piece.grabLocalX,
        y: WIN_ORIGIN_Y + piece.y + piece.grabLocalY,
      };
      const relT = clamp((frame - (piece.dragEndFrame + 6)) / 24, 0, 1);
      return quadBezier(
        targetWorld,
        {
          x: (targetWorld.x + cursor.parkPoint.x) / 2,
          y: (targetWorld.y + cursor.parkPoint.y) / 2 - 40,
        },
        cursor.parkPoint,
        easeOutQuint(relT),
      );
    }

    const t = clamp((frame - 204) / (312 - 204), 0, 1);
    const ctrl1: Vec2 = { x: cursor.patrolMid.x, y: cursor.patrolMid.y };
    const ctrl2: Vec2 = {
      x: lerp(cursor.patrolMid.x, cursor.parkPoint.x, 0.55) + Math.sin(cursor.index) * 140,
      y: lerp(cursor.patrolMid.y, cursor.parkPoint.y, 0.55) + Math.cos(cursor.index) * 110,
    };
    return cubicBezierPoint(burstEnd, ctrl1, ctrl2, cursor.parkPoint, easeInOutCubic(t));
  }

  const swirlDuration = collapseEndFrame - beat5Start - cursor.swirlDelay;
  const rawT = clamp((frame - (beat5Start + cursor.swirlDelay)) / Math.max(12, swirlDuration), 0, 1);
  const suction = easeInExpo(rawT) * 0.72 + Math.pow(rawT, 2.4) * 0.28;

  const dx = cursor.parkPoint.x - SCREEN_CX;
  const dy = cursor.parkPoint.y - SCREEN_CY;
  const startR = Math.hypot(dx, dy);
  const startTheta = Math.atan2(dy, dx);

  const currentR = startR * (1 - suction);
  const currentTheta = startTheta + suction * cursor.swirlTurns * Math.PI * 2;

  return {
    x: SCREEN_CX + Math.cos(currentTheta) * currentR,
    y: SCREEN_CY + Math.sin(currentTheta) * currentR,
  };
}
