import React from 'react';
import { random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VectorCursor } from '../components/cursors/VectorCursor';
import { FullLxvWindow } from '../components/lxv-ui/FullLxvWindow';
import { LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../components/lxv-ui/LxvWindowFrame';
import { AuthenticMemberNode } from '../components/lxv-ui/VoiceRingInnerPiece';
import { PROMO_TIMELINE } from '../config/masterTimeline';
import { SPRINGS } from '../config/timeline';
import { TOKENS } from '../config/tokens';
import { clamp, easeInExpo, easeInOutCubic, easeOutBack, easeOutExpo, easeOutQuint, lerp, quadBezier } from '../utils/math';
import { SCREEN_CX, SCREEN_CY, WIN_ORIGIN_X, WIN_ORIGIN_Y } from '../shots/Shot1/layout';

interface MemberInfo {
  id: number;
  initial: string;
  name: string;
  color: string;
}

const NAMES = [
  '小明', '阿澈', '林一', 'Nara', '老周',
  '苏打水', '陈小北', 'Kite', '夜航西飞', '米粒',
  '老鹰', '沈知', 'Vega', '白茶', '可乐',
  '阿杰', '星野', '橘子', '木舟', '清风',
  '山岚', '北川', '雨落', '阿哲', '子墨',
  '南风', '晚照', '溪流', '青柠', '墨羽',
  '云深', '轻舟', '星河', '朝露', '暮色',
  '花开', '微光', '远航', '拾光', '听风',
  '松间', '雪见', '初晴', '江月', '半夏',
  '浮生', '长歌', '知秋', '逐影', '凌风',
];

const ALL_50: MemberInfo[] = NAMES.map((name, i) => ({
  id: i,
  initial: name[0],
  name,
  color: TOKENS.avatars[i % TOKENS.avatars.length],
}));

/** Exact 4-ring Crowd Dot Matrix layout from client/windows/Services/VoiceDotLayoutService.cs */
const DOT_TIERS = [
  { radius: 108, dot: 34, count: 9 },
  { radius: 158, dot: 28, count: 12 },
  { radius: 204, dot: 22, count: 14 },
  { radius: 246, dot: 18, count: 15 },
];
const YIELD_DECAY = [1.0, 0.6, 0.25];

/**
 * Act 3 (42.45s – 66.45s): Voice Core Showcase
 * - S3-1 (42.45–44.45): Apple close-up on self avatar -> FocalRing blue spin -> 44.45s 12:00 green completion sweep
 * - S3-2 (44.45–48.45): 5 friends radial inhale (40ms stagger, 650ms decel) with warm amber speaking rings
 * - S3-3 (48.45–54.45): 10 more friends join -> 300ms balanced dual-ring reflow (6 inner + 9 outer) + Apple macro orbital camera glide
 * - S3-4 (54.45–58.45): Cursor opens Member Card -> clicks Voice Poke (已戳!) -> opens Voice Menu -> slides Member Volume
 * - S3-5 (58.45–64.45): 50-person 4-ring Crowd Dot Matrix with speakers popping out big & neighbors gently yielding along arc
 * - S3-6 (64.45–66.45): 64.45s click Deafen (deep-sea low-pass abyssal calm!) -> 66.00s click Leave Voice -> 50 dots silently scatter away
 */
export const Act3VoiceCore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { act3 } = PROMO_TIMELINE;

  // Workspace center inside 920x676 right area
  const wsCx = 460;
  const wsCy = 306;
  // Screen center of self avatar when window is at 1.0x
  const selfScreenX = WIN_ORIGIN_X + 360 + wsCx; // 1140
  const selfScreenY = WIN_ORIGIN_Y + 44 + wsCy; // 530

  const isMutedDeep = t >= act3.deepMuteAt;
  const deepMuteP = isMutedDeep ? easeOutExpo(clamp((t - act3.deepMuteAt) / 0.35, 0, 1)) : 0;
  const isLeaving = t >= act3.leaveVoiceAt;
  const leaveP = isLeaving ? easeInExpo(clamp((t - act3.leaveVoiceAt) / 0.45, 0, 1)) : 0;

  // =========================================================================
  // CAMERA RIG (Apple Push-in -> Single Ring -> Macro Orbital Glide -> Card -> 50 Crowd -> Deep Sea)
  // =========================================================================
  let camScale = 1.0;
  let camX = 0;
  let camY = 0;
  let camRotX = 0;
  let camRotY = 0;

  if (t < act3.focalGreenAt) {
    // S3-1: Smooth Apple push-in centered on self avatar
    const p = easeInOutCubic(clamp((t - act3.focalSpinStart) / 1.4, 0, 1));
    camScale = lerp(1.0, 2.05, p);
    camX = lerp(0, (SCREEN_CX - selfScreenX) * 0.92, p);
    camY = lerp(0, (SCREEN_CY - selfScreenY) * 0.92, p);
  } else if (t < act3.tenReflowAt) {
    // S3-2: Pull slightly back to showcase 5-person single ring inhale
    const p = easeOutQuint(clamp((t - act3.focalGreenAt) / 0.9, 0, 1));
    camScale = lerp(2.05, 1.18, p);
    camX = lerp((SCREEN_CX - selfScreenX) * 0.92, (SCREEN_CX - selfScreenX) * 0.25, p);
    camY = lerp((SCREEN_CY - selfScreenY) * 0.92, 0, p);
  } else if (t < act3.macroEnd) {
    // S3-3: Apple "Wonderful Design" precision macro orbital camera glide along dual concentric ring
    const p = clamp((t - act3.tenReflowAt) / (act3.macroEnd - act3.tenReflowAt), 0, 1);
    const enter = easeOutExpo(clamp(p / 0.2, 0, 1));
    const exit = easeInOutCubic(clamp((p - 0.82) / 0.18, 0, 1));
    const env = enter * (1 - exit * 0.72);
    camScale = lerp(1.15, 1.62, env);
    camRotX = lerp(0, 16, env);
    camRotY = lerp(-14, 15, easeInOutCubic(p)) * env;
    camX = (SCREEN_CX - selfScreenX) * 0.55 * env + Math.sin(p * Math.PI * 1.3) * 85 * env;
    camY = Math.cos(p * Math.PI) * 32 * env;
  } else if (t < act3.crowdDotsStart) {
    // S3-4: Clean composed medium close-up on friend node for Member Card & Voice Menu
    const p = easeOutQuint(clamp((t - act3.macroEnd) / 0.5, 0, 1));
    camScale = lerp(1.24, 1.34, p);
    camX = lerp((SCREEN_CX - selfScreenX) * 0.2, -160, p);
    camY = lerp(0, 26, p);
  } else if (t < act3.deepMuteAt) {
    // S3-5: Pull cleanly back to frame entire 50-person 4-ring Crowd Dot Matrix
    const p = easeOutQuint(clamp((t - act3.crowdDotsStart) / 0.65, 0, 1));
    camScale = lerp(1.34, 1.06, p);
    camX = lerp(-160, (SCREEN_CX - selfScreenX) * 0.18, p);
    camY = lerp(26, 0, p);
  } else {
    // S3-6: Deep-sea stillness slight gentle pull & centering onto self circle for seamless handoff into Act 4!
    const p = easeInOutCubic(clamp((t - act3.deepMuteAt) / 1.9, 0, 1));
    const leaveCenter = easeInOutCubic(clamp((t - act3.leaveVoiceAt) / 0.45, 0, 1));
    camScale = lerp(1.06, 1.0, p);
    camX = lerp((SCREEN_CX - selfScreenX) * 0.18, SCREEN_CX - selfScreenX, leaveCenter);
    camY = lerp(0, SCREEN_CY - selfScreenY, leaveCenter);
  }

  // =========================================================================
  // S3-1 FOCAL RING (Blue Spin -> 44.45s 12:00 Green Dot -> Clockwise 360° Sweep)
  // =========================================================================
  const showFocalRing = t < act3.focalGreenAt + 0.85;
  const focalRadius = 48;
  const focalCirc = 2 * Math.PI * focalRadius;
  let focalDash = focalCirc * 0.28;
  let focalRot = ((t - act3.focalSpinStart) / 1.1) * 360;
  let focalColor: string = TOKENS.accentBlue;
  let focalOpacity = 1;

  if (t >= act3.focalGreenAt - 0.18 && t < act3.focalGreenAt) {
    // Converge arc into 12 o'clock green dot
    const cp = clamp((t - (act3.focalGreenAt - 0.18)) / 0.18, 0, 1);
    focalDash = lerp(focalCirc * 0.28, 6, easeOutQuint(cp));
    focalRot = lerp(focalRot, 0, cp);
    focalColor = cp > 0.5 ? TOKENS.confirmedGreen : TOKENS.accentBlue;
  } else if (t >= act3.focalGreenAt) {
    const sp = clamp((t - act3.focalGreenAt) / 0.32, 0, 1);
    focalDash = lerp(6, focalCirc, easeOutQuint(sp));
    focalRot = 0;
    focalColor = TOKENS.confirmedGreen;
    focalOpacity = 1 - clamp((t - (act3.focalGreenAt + 0.42)) / 0.38, 0, 1);
  }

  // =========================================================================
  // VOICE BOARD MEMBERS: Single (5) -> Dual (15) -> Crowd Dot Matrix (50)
  // =========================================================================
  const isCrowdMode = t >= act3.crowdDotsStart;
  const isDualMode = t >= act3.tenReflowAt && !isCrowdMode;
  const reflowT = isDualMode ? easeInOutCubic(clamp((t - act3.tenReflowAt) / 0.38, 0, 1)) : 0;

  // Dynamic active speakers in 50-person dot mode (cycles organically across rings, stops completely at deepMuteAt)
  const expandedDotIds = new Set<number>();
  if (isCrowdMode && !isMutedDeep) {
    const slot = Math.floor((t - act3.crowdDotsStart) / 0.55);
    expandedDotIds.add((slot * 7 + 2) % 50);
    expandedDotIds.add((slot * 11 + 17) % 50);
    expandedDotIds.add((slot * 5 + 31) % 50);
    expandedDotIds.add((slot * 13 + 41) % 50);
    if (t > act3.crowdDotsStart + 2.2) {
      expandedDotIds.add((slot * 3 + 9) % 50);
    }
  }

  // S3-4 Interaction States (Member Card + Poke + Voice Menu)
  const showMemberCard = t >= act3.cardOpenAt && t < act3.volumeMenuAt;
  const isPoked = t >= act3.pokeClickAt;
  const showVoiceMenu = t >= act3.volumeMenuAt && t < act3.volumeCloseAt;
  const volumeVal = showVoiceMenu
    ? Math.round(lerp(100, 136, easeInOutCubic(clamp((t - (act3.volumeMenuAt + 0.35)) / 0.85, 0, 1))))
    : 100;

  // S3-4 & S3-6 Cursor Coordinates (in workspace-local 920x676 coordinates)
  let showWsCursor = false;
  let wsCursorX = wsCx;
  let wsCursorY = wsCy;
  let wsCursorClick = false;

  const targetFriendX = wsCx + Math.cos(-Math.PI / 2) * 124; // 小明 (top inner node)
  const targetFriendY = wsCy + Math.sin(-Math.PI / 2) * 124;
  const pokeBtnX = targetFriendX + 195;
  const pokeBtnY = targetFriendY + 132;
  const sliderX = targetFriendX + 135 + ((volumeVal - 100) / 36) * 48;
  const sliderY = targetFriendY + 76;
  const deafenBtnX = 460 - 163 + 126; // Deafen button inside 326px centered control bar
  const deafenBtnY = 622;
  const leaveBtnX = 460 + 108;
  const leaveBtnY = 622;

  if (t >= act3.macroEnd && t < act3.crowdDotsStart) {
    showWsCursor = true;
    if (t < act3.cardOpenAt) {
      const p = easeOutQuint(clamp((t - act3.macroEnd) / (act3.cardOpenAt - act3.macroEnd), 0, 1));
      const pos = quadBezier({ x: 740, y: 460 }, { x: 640, y: 260 }, { x: targetFriendX, y: targetFriendY }, p);
      wsCursorX = pos.x;
      wsCursorY = pos.y;
    } else if (t < act3.pokeClickAt) {
      const p = easeInOutCubic(clamp((t - act3.cardOpenAt) / (act3.pokeClickAt - act3.cardOpenAt), 0, 1));
      wsCursorX = lerp(targetFriendX, pokeBtnX, p);
      wsCursorY = lerp(targetFriendY, pokeBtnY, p);
    } else if (t < act3.volumeMenuAt) {
      const p = easeInOutCubic(clamp((t - (act3.pokeClickAt + 0.35)) / 0.55, 0, 1));
      wsCursorX = lerp(pokeBtnX, targetFriendX, p);
      wsCursorY = lerp(pokeBtnY, targetFriendY, p);
    } else {
      const p = easeInOutCubic(clamp((t - act3.volumeMenuAt) / 0.35, 0, 1));
      wsCursorX = lerp(targetFriendX, sliderX, p);
      wsCursorY = lerp(targetFriendY, sliderY, p);
    }
    wsCursorClick =
      Math.abs(t - act3.cardOpenAt) < 0.06 ||
      Math.abs(t - act3.pokeClickAt) < 0.06 ||
      Math.abs(t - act3.volumeMenuAt) < 0.06;
  } else if (t >= act3.deepMuteAt - 0.55 && t < act3.leaveVoiceAt + 0.25) {
    showWsCursor = true;
    if (t < act3.deepMuteAt) {
      const p = easeOutQuint(clamp((t - (act3.deepMuteAt - 0.55)) / 0.55, 0, 1));
      wsCursorX = lerp(680, deafenBtnX, p);
      wsCursorY = lerp(490, deafenBtnY, p);
    } else if (t < act3.leaveVoiceAt - 0.5) {
      wsCursorX = deafenBtnX;
      wsCursorY = deafenBtnY;
    } else {
      const p = easeInOutCubic(clamp((t - (act3.leaveVoiceAt - 0.5)) / 0.5, 0, 1));
      wsCursorX = lerp(deafenBtnX, leaveBtnX, p);
      wsCursorY = lerp(deafenBtnY, leaveBtnY, p);
    }
    wsCursorClick = Math.abs(t - act3.deepMuteAt) < 0.07 || Math.abs(t - act3.leaveVoiceAt) < 0.07;
  }

  // Chrome fade out right as leaving voice finishes (seamless into Act 4 pure black cosmos)
  const chromeFadeOut = isLeaving ? clamp((t - act3.leaveVoiceAt) / 0.42, 0, 1) : 0;

  const workspace = (
    <div style={{ width: 920, height: 676, position: 'relative', fontFamily: TOKENS.fontSans, color: TOKENS.textPrimary }}>
      {/* Workspace Header */}
      <div
        style={{
          height: 44,
          padding: '0 20px 0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: 1 - chromeFadeOut,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 600 }}>
          休息室{' '}
          <span style={{ fontWeight: 400, fontSize: 12.5, color: TOKENS.textSecondary }}>
            · 语音频道 · {isCrowdMode ? '50' : isDualMode ? '16' : t >= act3.fiveInhaleStart ? '6' : '1'} 人
          </span>
        </span>
        <span style={{ fontSize: 12.5, color: isMutedDeep ? TOKENS.dangerRose : TOKENS.textSecondary }}>
          {isMutedDeep ? '已静音（同时闭麦）' : isCrowdMode ? '点阵圈模式 · 50 人在线' : '已加入 休息室'}
        </span>
      </div>

      {/* Concentric Whisper Guide Rings */}
      {!isCrowdMode && t >= act3.fiveInhaleStart && (
        <svg width={920} height={676} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 1 - chromeFadeOut }}>
          <circle cx={wsCx} cy={wsCy} r={isDualMode ? 124 : 158} fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="5 9" />
          {isDualMode && (
            <circle cx={wsCx} cy={wsCy} r={226} fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="5 9" opacity={reflowT} />
          )}
        </svg>
      )}

      {/* ===== SINGLE RING (5) & BALANCED DUAL RING (15: 6 inner + 9 outer) ===== */}
      {!isCrowdMode &&
        t >= act3.fiveInhaleStart &&
        ALL_50.slice(0, isDualMode ? 15 : 5).map((m, i) => {
          const isInitial5 = i < 5;
          const inhaleDelay = isInitial5 ? i * 0.04 : (i - 5) * 0.032;
          const inhaleStart = isInitial5 ? act3.fiveInhaleStart : act3.tenReflowAt;
          const inhP = clamp((t - (inhaleStart + inhaleDelay)) / 0.65, 0, 1);
          if (inhP <= 0) return null;
          const inhEased = easeOutQuint(inhP);

          // Single ring target (5 members at radius 158)
          const singleAng = (-90 + (i / 5) * 360) * (Math.PI / 180);
          const sx = wsCx + Math.cos(singleAng) * 158;
          const sy = wsCy + Math.sin(singleAng) * 158;

          // Dual ring target (15 members: 6 inner @ r=124, 9 outer @ r=226)
          const inInner = i < 6;
          const dualIdx = inInner ? i : i - 6;
          const dualTotal = inInner ? 6 : 9;
          const dualR = inInner ? 124 : 226;
          const dualAng = (-90 + (dualIdx / dualTotal) * 360 + (inInner ? 0 : 20)) * (Math.PI / 180);
          const dx = wsCx + Math.cos(dualAng) * dualR;
          const dy = wsCy + Math.sin(dualAng) * dualR;

          const baseX = isInitial5 ? lerp(sx, dx, reflowT) : dx;
          const baseY = isInitial5 ? lerp(sy, dy, reflowT) : dy;

          // Radial inhale from outward along angle
          const curAng = Math.atan2(baseY - wsCy, baseX - wsCx);
          const fromX = baseX + Math.cos(curAng) * 380;
          const fromY = baseY + Math.sin(curAng) * 380;
          const x = lerp(fromX, baseX, inhEased);
          const y = lerp(fromY, baseY, inhEased);

          const isSpeaker = (i === 0 || i === 2 || i === 7 || i === 11) && !isMutedDeep;
          const lvl = isSpeaker ? 0.5 + 0.5 * Math.abs(Math.sin(t * 7.5 + i)) : 0;

          return (
            <div
              key={m.id}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                transform: `translate(-50%, -44%) scale(${lerp(1.1, 1.0, inhEased)})`,
                opacity: clamp(inhP * 2.2, 0, 1),
              }}
            >
              <AuthenticMemberNode
                initial={m.initial}
                name={m.name}
                bgColor={m.color}
                diameter={isDualMode ? 64 : 72}
                speaking={isSpeaker}
                speakingLevel={lvl}
              />
            </div>
          );
        })}

      {/* ===== 50-PERSON 4-RING CROWD DOT MATRIX (exact VoiceDotLayoutService.cs) ===== */}
      {isCrowdMode &&
        (() => {
          const morphP = easeOutExpo(clamp((t - act3.crowdDotsStart) / 0.55, 0, 1));
          let cursorIdx = 0;
          const rendered: React.ReactNode[] = [];

          DOT_TIERS.forEach((tier, rIdx) => {
            const members = ALL_50.slice(cursorIdx, cursorIdx + tier.count);
            cursorIdx += tier.count;
            const n = members.length;
            const step = 360 / n;
            const start = -90 + (rIdx % 2 === 1 ? step / 2 : 0);

            // Compute neighbor angular yield from expanded speaking dots
            const shifts = new Array<number>(n).fill(0);
            const pushDeg = (((54 - tier.dot) / 2 + 3) / tier.radius) * (180 / Math.PI);
            for (let i = 0; i < n; i++) {
              if (!expandedDotIds.has(members[i].id)) continue;
              for (let k = 1; k <= YIELD_DECAY.length; k++) {
                const push = pushDeg * YIELD_DECAY[k - 1];
                shifts[(i + k) % n] += push;
                shifts[((i - k) % n + n) % n] -= push;
              }
            }

            members.forEach((m, i) => {
              const isExp = expandedDotIds.has(m.id);
              const baseAng = start + i * step;
              const ang = (baseAng + (isExp ? 0 : clamp(shifts[i], -step * 0.44, step * 0.44))) * (Math.PI / 180);
              const dist = tier.radius * lerp(1.18, 1.0, morphP) + leaveP * 480;
              const x = wsCx + Math.cos(ang) * dist;
              const y = wsCy + Math.sin(ang) * dist;
              const d = isExp ? 54 : tier.dot;
              const popScale = isExp ? easeOutBack(1, 0.3) : 1;

              rendered.push(
                <div
                  key={m.id}
                  style={{
                    position: 'absolute',
                    left: x,
                    top: y,
                    transform: `translate(-50%, -50%) scale(${popScale * (1 - leaveP * 0.35)})`,
                    opacity: (1 - leaveP) * (isMutedDeep ? 0.65 : 1),
                    zIndex: isExp ? 20 : 5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: d,
                      height: d,
                      borderRadius: '50%',
                      background: m.color,
                      color: '#F2F0EC',
                      fontSize: isExp ? 21 : Math.max(9, Math.round(d * 0.44)),
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isExp
                        ? `0 0 0 2.5px ${TOKENS.speakingAmber}, 0 0 0 7px rgba(232,176,75,0.34)`
                        : '0 2px 6px rgba(0,0,0,0.35)',
                    }}
                  >
                    {m.initial}
                  </div>
                  {isExp && (
                    <span
                      style={{
                        marginTop: 3,
                        fontSize: 11,
                        fontWeight: 600,
                        color: '#FFF',
                        background: 'rgba(18,20,24,0.82)',
                        padding: '1px 6px',
                        borderRadius: 4,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {m.name}
                    </span>
                  )}
                </div>,
              );
            });
          });
          return rendered;
        })()}

      {/* ===== CENTER SELF NODE (Rock-Solid Anchor Throughout Entire Act 3!) ===== */}
      <div
        style={{
          position: 'absolute',
          left: wsCx,
          top: wsCy,
          transform: 'translate(-50%, -44%)',
          zIndex: 30,
        }}
      >
        {/* S3-1 FocalRing Blue Spin -> 12:00 Green Sweep */}
        {showFocalRing && (
          <svg
            width={116}
            height={116}
            viewBox="0 0 116 116"
            style={{
              position: 'absolute',
              left: '50%',
              top: 44,
              transform: `translate(-50%, -50%) rotate(${focalRot - 90}deg)`,
              opacity: focalOpacity,
              pointerEvents: 'none',
            }}
          >
            <circle
              cx={58}
              cy={58}
              r={focalRadius}
              fill="none"
              stroke={focalColor}
              strokeWidth={3.2}
              strokeLinecap="round"
              strokeDasharray={`${focalDash} ${focalCirc}`}
            />
          </svg>
        )}

        <AuthenticMemberNode
          initial="凉"
          name={chromeFadeOut > 0.7 ? '' : '凉席'}
          bgColor={TOKENS.selfDiscBg}
          diameter={88}
          isSelf
        />
      </div>

      {/* ===== S3-4 AUTHENTIC MEMBER CARD + VOICE POKE ===== */}
      {showMemberCard && (
        <div
          style={{
            position: 'absolute',
            left: targetFriendX + 44,
            top: targetFriendY - 12,
            width: 268,
            borderRadius: 12,
            background: '#26292E',
            border: `1px solid rgba(255,255,255,0.14)`,
            boxShadow: '0 20px 44px rgba(0,0,0,0.68)',
            padding: 16,
            zIndex: 60,
            transform: `scale(${spring({ frame: Math.round((t - act3.cardOpenAt) * fps), fps, config: SPRINGS.snappyPop })})`,
            transformOrigin: 'top left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                background: TOKENS.avatars[0],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 19,
                boxShadow: `0 0 0 2px ${TOKENS.speakingAmber}`,
              }}
            >
              小
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>小明</div>
              <div style={{ fontSize: 11.5, color: TOKENS.textSecondary }}>频道成员 · 正在说话</div>
            </div>
          </div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${TOKENS.borderLight}`, fontSize: 11.5, color: TOKENS.textSecondary, display: 'flex', justifyContent: 'space-between' }}>
            <span>延迟 14 ms · 丢包 0.0%</span>
            <span style={{ fontFamily: TOKENS.fontMono }}>IPv4</span>
          </div>
          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 7,
                background: isPoked ? 'rgba(232,176,75,0.22)' : 'rgba(96,205,255,0.18)',
                border: `1px solid ${isPoked ? TOKENS.speakingAmber : TOKENS.accentBlue}`,
                color: isPoked ? TOKENS.speakingAmber : TOKENS.accentBlue,
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              {isPoked ? '✓ 已戳' : '戳一戳'}
            </div>
          </div>
        </div>
      )}

      {/* Poke ripple on 小明 */}
      {isPoked && t < act3.pokeClickAt + 0.55 && (
        <svg width={920} height={676} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 55 }}>
          <circle
            cx={targetFriendX}
            cy={targetFriendY}
            r={34 + easeOutExpo((t - act3.pokeClickAt) / 0.55) * 58}
            fill="none"
            stroke={TOKENS.speakingAmber}
            strokeWidth={3}
            strokeOpacity={1 - (t - act3.pokeClickAt) / 0.55}
          />
        </svg>
      )}

      {/* ===== S3-4 AUTHENTIC VOICE MENU (LOCAL MEMBER VOLUME SLIDER) ===== */}
      {showVoiceMenu && (
        <div
          style={{
            position: 'absolute',
            left: targetFriendX + 44,
            top: targetFriendY + 12,
            width: 244,
            borderRadius: 10,
            background: '#26292E',
            border: `1px solid rgba(255,255,255,0.14)`,
            boxShadow: '0 20px 44px rgba(0,0,0,0.68)',
            padding: 14,
            zIndex: 62,
          }}
        >
          <div style={{ fontSize: 11.5, color: TOKENS.textSecondary }}>仅改变你本机听到「小明」的音量</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 13 }}>
            <span>成员音量</span>
            <span style={{ fontFamily: TOKENS.fontMono, color: TOKENS.accentBlue, fontWeight: 600 }}>{volumeVal}%</span>
          </div>
          <div style={{ marginTop: 10, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.12)', position: 'relative' }}>
            <div style={{ width: `${(volumeVal / 200) * 100}%`, height: '100%', borderRadius: 3, background: TOKENS.accentBlue }} />
            <div
              style={{
                position: 'absolute',
                left: `${(volumeVal / 200) * 100}%`,
                top: -5,
                width: 16,
                height: 16,
                borderRadius: 8,
                background: '#FFF',
                border: `3px solid ${TOKENS.accentBlue}`,
                transform: 'translateX(-50%)',
              }}
            />
          </div>
        </div>
      )}

      {/* ===== BOTTOM FLOATING VOICE CONTROL BAR (Turns Authentic Crimson on 64.45s Deafen!) ===== */}
      {t >= act3.focalGreenAt && (
        <div
          style={{
            position: 'absolute',
            left: wsCx - 163,
            top: 596,
            width: 326,
            height: 52,
            borderRadius: 16,
            background: TOKENS.surfaceControlBar,
            border: `1px solid ${TOKENS.borderLight}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.42)',
            padding: '0 10px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            opacity: 1 - chromeFadeOut,
          }}
        >
          {/* Mic Button (forces red muted when deafened!) */}
          <div
            style={{
              width: 40,
              height: 36,
              borderRadius: 6,
              background: isMutedDeep ? '#4A2A2D' : TOKENS.surfaceButton,
              border: `1px solid ${isMutedDeep ? '#7A3A40' : TOKENS.borderLight}`,
              color: isMutedDeep ? TOKENS.dangerRose : TOKENS.textPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
            }}
          >
            {isMutedDeep ? '🔇' : '🎙'}
          </div>
          <div style={{ width: 26, height: 36, borderRadius: 6, background: TOKENS.surfaceButton, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: TOKENS.textSecondary }}>
            ⌃
          </div>
          <div style={{ width: 1, height: 24, background: TOKENS.borderLight, margin: '0 4px' }} />

          {/* Deafen Button (Turns red on 64.45s!) */}
          <div
            style={{
              width: 40,
              height: 36,
              borderRadius: 6,
              background: isMutedDeep ? '#4A2A2D' : TOKENS.surfaceButton,
              border: `1px solid ${isMutedDeep ? '#7A3A40' : TOKENS.borderLight}`,
              color: isMutedDeep ? TOKENS.dangerRose : TOKENS.textPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
            }}
          >
            {isMutedDeep ? '🔇' : '🔊'}
          </div>
          <div style={{ width: 26, height: 36, borderRadius: 6, background: TOKENS.surfaceButton, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: TOKENS.textSecondary }}>
            ⌃
          </div>
          <div style={{ width: 1, height: 24, background: TOKENS.borderLight, margin: '0 4px' }} />

          {/* Leave Voice */}
          <div
            style={{
              height: 36,
              padding: '0 12px',
              borderRadius: 6,
              background: TOKENS.surfaceButton,
              border: `1px solid ${TOKENS.borderLight}`,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
            }}
          >
            <span style={{ color: TOKENS.dangerRose }}>✕</span>
            <span>离开语音</span>
          </div>
        </div>
      )}

      {showWsCursor && (
        <VectorCursor
          variant="classic"
          size={30}
          x={wsCursorX}
          y={wsCursorY}
          scale={wsCursorClick ? 0.82 : 1}
          zIndex={90}
        />
      )}
    </div>
  );

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: TOKENS.canvasBg, position: 'relative', overflow: 'hidden', perspective: 1500 }}>
      {/* Deep-sea tranquil abyssal tint sweeping in at 64.45s (matches Velvet Orbit underwater low-pass!) */}
      {deepMuteP > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 50%, rgba(14, 38, 66, ${0.52 * deepMuteP}) 0%, rgba(6, 13, 28, ${0.72 * deepMuteP}) 65%, #05070C 100%)`,
            pointerEvents: 'none',
            zIndex: 45,
          }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${camX}px, ${camY}px, 0) scale(${camScale}) rotateX(${camRotX}deg) rotateY(${camRotY}deg)`,
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 50%',
        }}
      >
        <div style={{ position: 'absolute', left: WIN_ORIGIN_X, top: WIN_ORIGIN_Y }}>
          {chromeFadeOut < 0.99 ? (
            <div style={{ position: 'relative' }}>
              <div style={{ opacity: 1 - chromeFadeOut }}>
                <FullLxvWindow theme="dark" frame={frame} emptyWorkspace />
              </div>
              <div style={{ position: 'absolute', left: 360, top: 44, width: 920, height: 676 }}>
                {workspace}
              </div>
            </div>
          ) : (
            <div style={{ position: 'absolute', left: 360, top: 44, width: 920, height: 676 }}>
              <div style={{ position: 'absolute', left: wsCx, top: wsCy, transform: 'translate(-50%, -44%)' }}>
                <AuthenticMemberNode initial="凉" name="" bgColor={TOKENS.selfDiscBg} diameter={88} isSelf />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
