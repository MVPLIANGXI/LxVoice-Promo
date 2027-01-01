import React from 'react';
import { random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FullLxvWindow } from '../components/lxv-ui/FullLxvWindow';
import { LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from '../components/lxv-ui/LxvWindowFrame';
import { PROMO_TIMELINE } from '../config/masterTimeline';
import { SPRINGS } from '../config/timeline';
import { TOKENS } from '../config/tokens';
import { clamp, easeInOutCubic, easeOutBack, easeOutExpo, easeOutQuint, lerp } from '../utils/math';
import { SCREEN_CX, SCREEN_CY } from '../shots/Shot1/layout';

interface FriendStar {
  id: number;
  initial: string;
  color: string;
  angleDeg: number;
  dist: number;
  arriveOffset: number;
}

const CLUSTER_FRIENDS: FriendStar[] = [
  { id: 0, initial: '小', color: TOKENS.avatars[0], angleDeg: -52, dist: 235, arriveOffset: 0.15 },
  { id: 1, initial: '米', color: TOKENS.avatars[2], angleDeg: 18, dist: 260, arriveOffset: 0.55 },
  { id: 2, initial: '阿', color: TOKENS.avatars[1], angleDeg: 78, dist: 230, arriveOffset: 0.95 },
  { id: 3, initial: '林', color: TOKENS.avatars[3], angleDeg: -125, dist: 245, arriveOffset: 1.35 },
  { id: 4, initial: 'N', color: TOKENS.avatars[4], angleDeg: 138, dist: 255, arriveOffset: 1.75 },
  { id: 5, initial: '老', color: TOKENS.avatars[5], angleDeg: -18, dist: 275, arriveOffset: 2.1 },
];

/** Deterministic starfield + 3D spherical self-hosted server clusters on Earth */
const COSMIC_STARS = Array.from({ length: 110 }, (_, i) => ({
  id: i,
  x: random(`st-x-${i}`) * 1920,
  y: random(`st-y-${i}`) * 1080,
  r: 0.8 + random(`st-r-${i}`) * 1.9,
  op: 0.25 + random(`st-o-${i}`) * 0.65,
}));

const GLOBE_NODES = Array.from({ length: 44 }, (_, i) => {
  // Fibonacci sphere distribution for clean balanced Earth constellation
  const phi = Math.acos(1 - (2 * (i + 0.5)) / 44);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const isServer = i % 4 === 0;
  return {
    id: i,
    phi,
    theta,
    isServer,
    color: isServer ? '#60CDFF' : i % 3 === 0 ? '#E8B04B' : '#A7F3D0',
  };
});

/**
 * Act 4 (66.45–80.45s) + Outro (80.45–90.20s):
 * - S4-1 (66.45–70.45): Pitch-black space, single self ring pulsing 5 osu!-style concentric ripples
 * - S4-2 (70.45–72.45): 6th ripple hits independent Self-Hosted Server -> beam + fingerprint micro-spark -> center on Server
 * - S4-3 (72.45–75.45): 6 distant ripples arrive & ignite friend avatars into glowing warm constellation cluster
 * - S4-4 (75.45–80.45): Macro cosmic pullback -> server clusters curve into glowing 3D Earth occluding monumental 「自托管」!
 * - E1   (80.45–82.45): 「自托管」 fades -> LXV FocalRing sweeps around Earth -> Earth morphs into user avatar!
 * - E2   (82.45–86.45): Stars recede into dark Mica backdrop -> pullback to complete rectangular 1280x720 LXV window
 * - E3   (86.45–90.20): Playful Squash & Stretch Jelly Morph -> 1:1 rounded square Blue/White LXV Official Logo lockup!
 */
export const Act4AndOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { act4, outro } = PROMO_TIMELINE;

  // =========================================================================
  // OUTRO E2–E3 (82.45s – 90.20s): Avatar -> Full Window -> Squash & Stretch Jelly -> LXV Blue/White Logo!
  // =========================================================================
  if (t >= outro.morphAvatarAt) {
    // E2: 82.45 -> 86.45 (Avatar shrinks smoothly back into full 1280x720 LXV window)
    const pullbackP = easeInOutCubic(clamp((t - outro.morphAvatarAt) / (outro.pullbackWindowEnd - outro.morphAvatarAt), 0, 1));
    const windowFadeIn = easeOutQuint(clamp((t - (outro.morphAvatarAt + 0.55)) / 1.35, 0, 1));

    // E3: 86.45 -> 88.45 (Squash & Stretch Jelly Morph into 240x240 rounded-52px LXV Logo!)
    const isJelly = t >= outro.jellyStart;
    const jellyRaw = isJelly ? clamp((t - outro.jellyStart) / (outro.logoLockAt - outro.jellyStart), 0, 1) : 0;
    const jellyEase = easeInOutCubic(jellyRaw);
    const lockSpring =
      t >= outro.logoLockAt
        ? spring({ frame: Math.round((t - outro.logoLockAt) * fps), fps, config: { damping: 10, stiffness: 260, mass: 0.7 } })
        : 0;

    // Playful bouncy jelly squash & stretch curve on final beats
    const bounceWave = isJelly && t < outro.logoLockAt ? Math.sin(jellyRaw * Math.PI * 3) * (1 - jellyRaw) * 0.14 : 0;
    const lockBounce = t >= outro.logoLockAt ? (lockSpring - 1) * 0.18 : 0;

    const morphW = lerp(LXV_WINDOW_WIDTH, 240, jellyEase);
    const morphH = lerp(LXV_WINDOW_HEIGHT, 240, jellyEase);
    const morphRadius = lerp(10, 52, jellyEase);
    const scaleX = (1 + bounceWave + lockBounce) * (isJelly ? 1 : lerp(1.55, 1.0, pullbackP));
    const scaleY = (1 - bounceWave * 0.85 - lockBounce * 0.85) * (isJelly ? 1 : lerp(1.55, 1.0, pullbackP));

    const uiInnerOpacity = isJelly ? 1 - clamp(jellyRaw / 0.55, 0, 1) : windowFadeIn;
    const logoOverlayOpacity = isJelly ? clamp((jellyRaw - 0.35) / 0.55, 0, 1) : 0;
    const finalFadeOut = t >= outro.fadeOutStart ? 1 - clamp((t - outro.fadeOutStart) / (90.2 - outro.fadeOutStart), 0, 1) : 1;

    return (
      <div
        style={{
          width: 1920,
          height: 1080,
          backgroundColor: TOKENS.canvasBg,
          position: 'relative',
          overflow: 'hidden',
          opacity: finalFadeOut,
        }}
      >
        {/* Receding cosmic starfield softly dissolving into subtle Lxvoice dark backdrop */}
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: (1 - pullbackP) * 0.85 }}>
          {COSMIC_STARS.map((s) => (
            <circle key={s.id} cx={s.x} cy={s.y} r={s.r} fill="#FFF" fillOpacity={s.op} />
          ))}
        </svg>

        {/* Subtle blue halo behind final LXV Logo lockup */}
        {logoOverlayOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: SCREEN_CX,
              top: SCREEN_CY,
              width: 580,
              height: 580,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(0, 95, 184, ${0.34 * logoOverlayOpacity}) 0%, rgba(96, 205, 255, ${0.12 * logoOverlayOpacity}) 42%, rgba(9,9,11,0) 72%)`,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Morphing Container: Full 1280x720 LXV Window -> Jelly Squash & Stretch -> 240x240 Blue/White LXV Logo */}
        <div
          style={{
            position: 'absolute',
            left: SCREEN_CX,
            top: SCREEN_CY,
            width: morphW,
            height: morphH,
            borderRadius: morphRadius,
            transform: `translate(-50%, -50%) scale(${scaleX}, ${scaleY})`,
            overflow: 'hidden',
            background: logoOverlayOpacity > 0.5 ? TOKENS.lxvLogoBlue : '#1C1E21',
            boxShadow:
              logoOverlayOpacity > 0.5
                ? `0 24px 68px rgba(0, 95, 184, 0.52), 0 0 0 1px rgba(255,255,255,0.18) inset`
                : `0 28px 72px rgba(0,0,0,0.72)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Full Rectangular Lxvoice Main Window */}
          {uiInnerOpacity > 0.01 && (
            <div style={{ opacity: uiInnerOpacity, position: 'absolute', left: (morphW - LXV_WINDOW_WIDTH) / 2, top: (morphH - LXV_WINDOW_HEIGHT) / 2 }}>
              <FullLxvWindow theme="dark" frame={frame} liveIntensity={0.85} />
            </div>
          )}

          {/* E2 Initial User Avatar seamlessly shrinking into window center */}
          {!isJelly && windowFadeIn < 0.95 && (
            <div
              style={{
                width: lerp(220, 88, pullbackP),
                height: lerp(220, 88, pullbackP),
                borderRadius: '50%',
                background: TOKENS.selfDiscBg,
                color: '#10100E',
                fontSize: lerp(88, 34, pullbackP),
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 1 - windowFadeIn,
                boxShadow: `0 0 0 4px #1C1E21, 0 0 0 8px ${TOKENS.accentBlue}`,
              }}
            >
              凉
            </div>
          )}

          {/* Official Blue & White LXV Geometric Logo (tools/app-icon/lxv-app-icon.svg) */}
          {logoOverlayOpacity > 0.01 && (
            <svg
              width={240}
              height={240}
              viewBox="0 0 256 256"
              style={{ opacity: logoOverlayOpacity, display: 'block', position: 'relative', zIndex: 10 }}
            >
              <rect x="0" y="0" width="256" height="256" rx="52" fill={TOKENS.lxvLogoBlue} />
              <g fill="#FFFFFF">
                <polygon points="34,88 54,88 54,148 78,148 78,168 34,168" />
                <polygon points="88,88 112,88 150,168 126,168" />
                <polygon points="126,88 150,88 112,168 88,168" />
                <polygon points="160,88 184,88 203,168 179,168" />
                <polygon points="198,88 222,88 203,168 179,168" />
              </g>
            </svg>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // S4-4 (75.45–80.45s) & OUTRO E1 (80.45–82.45s): 3D Cosmic Constellation Earth + Occluded 「自托管」 + FocalRing Morph!
  // =========================================================================
  if (t >= act4.globeRevealStart) {
    const globeIn = easeOutExpo(clamp((t - act4.globeRevealStart) / 1.4, 0, 1));
    const isE1 = t >= outro.globeRingStart;
    const e1P = isE1 ? clamp((t - outro.globeRingStart) / (outro.morphAvatarAt - outro.globeRingStart), 0, 1) : 0;

    // Gentle majestic Earth rotation
    const rotY = (t - act4.globeRevealStart) * 0.42;
    const globeR = isE1 ? lerp(240, 175, easeInOutCubic(e1P)) : lerp(170, 240, globeIn);

    // Project 3D Fibonacci sphere constellation nodes into front & back hemispheres for real occlusion!
    const projected = GLOBE_NODES.map((n) => {
      const th = n.theta + rotY;
      const x3 = Math.sin(n.phi) * Math.cos(th);
      const y3 = Math.cos(n.phi);
      const z3 = Math.sin(n.phi) * Math.sin(th); // +z = front hemisphere
      return {
        ...n,
        sx: SCREEN_CX + x3 * globeR,
        sy: SCREEN_CY + y3 * globeR,
        z: z3,
      };
    });

    const frontNodes = projected.filter((n) => n.z >= 0);
    const backNodes = projected.filter((n) => n.z < 0);

    // Typography 「自托管」 rises cleanly behind front hemisphere, fades out in E1
    const textOpacity = isE1
      ? 1 - clamp(e1P / 0.3, 0, 1)
      : easeOutQuint(clamp((t - (act4.globeRevealStart + 0.85)) / 1.0, 0, 1));

    // E1 LXV FocalRing wrapping around Earth's silhouette -> finishes green sweep at 82.45s
    const ringR = globeR + 22;
    const ringC = 2 * Math.PI * ringR;
    const ringSweep = isE1 ? easeInOutCubic(e1P) : 0;
    const ringColor = e1P > 0.72 ? TOKENS.confirmedGreen : TOKENS.accentBlue;

    // Earth smoothly cross-fades into glowing sky-blue user avatar right at end of E1 (81.85..82.45s)
    const avatarMorphP = isE1 ? easeInOutCubic(clamp((e1P - 0.65) / 0.35, 0, 1)) : 0;

    return (
      <div style={{ width: 1920, height: 1080, backgroundColor: '#05070C', position: 'relative', overflow: 'hidden' }}>
        {/* Deep Cosmos Starfield */}
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
          {COSMIC_STARS.map((s) => (
            <circle key={s.id} cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" fillOpacity={s.op * globeIn} />
          ))}

          {/* Cosmic Atmosphere Aura */}
          <defs>
            <radialGradient id="earth-halo">
              <stop offset="0%" stopColor="rgba(96,205,255,0.22)" />
              <stop offset="55%" stopColor="rgba(0,95,184,0.12)" />
              <stop offset="100%" stopColor="rgba(5,7,12,0)" />
            </radialGradient>
            <radialGradient id="earth-sphere" cx="38%" cy="34%" r="68%">
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="52%" stopColor="#0E1B30" />
              <stop offset="100%" stopColor="#060A14" />
            </radialGradient>
          </defs>
          <circle cx={SCREEN_CX} cy={SCREEN_CY} r={globeR * 1.55} fill="url(#earth-halo)" />

          {/* BACK HEMISPHERE nodes & faint latitude/longitude arcs */}
          <g opacity={0.35 * (1 - avatarMorphP)}>
            {backNodes.map((n) => (
              <circle key={n.id} cx={n.sx} cy={n.sy} r={n.isServer ? 4.5 : 2.5} fill={n.color} />
            ))}
          </g>
        </svg>

        {/* MONUMENTAL MINIMALIST WHITE TYPOGRAPHY 「自托管」 (Sits BEHIND foreground Earth for 3D occlusion!) */}
        {textOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              zIndex: 10,
              opacity: textOpacity,
            }}
          >
            <div
              style={{
                fontSize: 320,
                fontWeight: 800,
                letterSpacing: 36,
                paddingLeft: 36,
                color: 'rgba(255, 255, 255, 0.96)',
                fontFamily: TOKENS.fontSans,
                transform: `translateY(-232px) scale(${lerp(0.92, 1.0, textOpacity)})`,
                textShadow: '0 12px 48px rgba(0,0,0,0.65)',
              }}
            >
              自托管
            </div>
          </div>
        )}

        {/* FOREGROUND 3D GLOWING CONSTELLATION EARTH (Occludes center of 「自托管」!) */}
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, zIndex: 20 }}>
          {/* Solid dark cosmic sphere occluding text behind it */}
          <circle
            cx={SCREEN_CX}
            cy={SCREEN_CY}
            r={globeR}
            fill="url(#earth-sphere)"
            stroke="rgba(96,205,255,0.42)"
            strokeWidth={2}
            opacity={1 - avatarMorphP}
          />

          {/* Subtle curved latitude & meridian wireframe arcs */}
          <g fill="none" stroke="rgba(96,205,255,0.16)" strokeWidth={1.1} opacity={1 - avatarMorphP}>
            <ellipse cx={SCREEN_CX} cy={SCREEN_CY} rx={globeR} ry={globeR * 0.34} />
            <ellipse cx={SCREEN_CX} cy={SCREEN_CY} rx={globeR} ry={globeR * 0.68} />
            <ellipse cx={SCREEN_CX} cy={SCREEN_CY} rx={globeR * 0.36} ry={globeR} />
            <ellipse cx={SCREEN_CX} cy={SCREEN_CY} rx={globeR * 0.72} ry={globeR} />
          </g>

          {/* Luminous Self-Hosted Constellation Connections on Front Hemisphere */}
          <g opacity={1 - avatarMorphP}>
            {frontNodes.map((a, idx) => {
              const b = frontNodes[(idx + 1) % frontNodes.length];
              const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
              if (d > globeR * 0.85) return null;
              return (
                <line
                  key={`link-${a.id}`}
                  x1={a.sx}
                  y1={a.sy}
                  x2={b.sx}
                  y2={b.sy}
                  stroke={a.isServer ? '#60CDFF' : '#E8B04B'}
                  strokeWidth={1.4}
                  strokeOpacity={0.55 * (0.4 + a.z * 0.6)}
                />
              );
            })}

            {frontNodes.map((n) => (
              <g key={`fn-${n.id}`}>
                <circle cx={n.sx} cy={n.sy} r={n.isServer ? 12 : 6} fill={n.color} fillOpacity={0.22 * n.z} />
                <circle cx={n.sx} cy={n.sy} r={n.isServer ? 5.2 : 3.2} fill={n.color} fillOpacity={0.6 + 0.4 * n.z} />
              </g>
            ))}
          </g>

          {/* E1 LXV FocalRing Loading Arc Rotating Around Earth -> Turns Green at 82.45s */}
          {isE1 && (
            <circle
              cx={SCREEN_CX}
              cy={SCREEN_CY}
              r={ringR}
              fill="none"
              stroke={ringColor}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(12, ringSweep * ringC)} ${ringC}`}
              transform={`rotate(${-90 + e1P * 180} ${SCREEN_CX} ${SCREEN_CY})`}
            />
          )}
        </svg>

        {/* E1 Final Seamless Morph: Earth becomes centered Sky-Blue User Avatar! */}
        {avatarMorphP > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: SCREEN_CX,
              top: SCREEN_CY,
              width: globeR * 2,
              height: globeR * 2,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              background: TOKENS.selfDiscBg,
              color: '#10100E',
              fontSize: Math.round(globeR * 0.78),
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: avatarMorphP,
              zIndex: 25,
            }}
          >
            凉
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // S4-1 (66.45–70.45s) + S4-2 (70.45–72.45s) + S4-3 (72.45–75.45s):
  // osu! Ripples -> Independent Server Hit + Fingerprint Spark -> Friends Constellation Cluster!
  // =========================================================================
  const serverBaseOffset = 340;
  // Camera smoothly shifts from Self-Centered -> Server-Centered after serverHitAt (71.25..72.45)
  const panToServer = easeInOutCubic(clamp((t - act4.serverHitAt) / (act4.serverCenterAt - act4.serverHitAt), 0, 1));
  const selfX = lerp(SCREEN_CX, SCREEN_CX - serverBaseOffset, panToServer);
  const selfY = SCREEN_CY;
  const serverX = selfX + serverBaseOffset;
  const serverY = SCREEN_CY;

  const serverLit = t >= act4.serverHitAt;
  const serverPop = serverLit ? easeOutBack(clamp((t - act4.serverHitAt) / 0.45, 0, 1), 1.3) : 0;
  const beamProgress = serverLit ? easeOutExpo(clamp((t - act4.serverHitAt) / 0.5, 0, 1)) : 0;
  const fpFlashP =
    t >= act4.fingerprintFlashAt && t < act4.fingerprintFlashAt + 1.4
      ? Math.sin(clamp((t - act4.fingerprintFlashAt) / 1.4, 0, 1) * Math.PI)
      : 0;

  return (
    <div style={{ width: 1920, height: 1080, backgroundColor: '#05070C', position: 'relative', overflow: 'hidden' }}>
      {/* Subtle Deep Cosmos Ambient Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(16, 32, 54, 0.36) 0%, #05070C 72%)',
        }}
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* S4-1: 5 osu!-style Concentric Ripples Pulsing Outward & Fading at 45% */}
        {act4.rippleTimes.map((rt, idx) => {
          const dt = t - rt;
          if (dt < 0 || dt > 1.65) return null;
          const isSixth = idx === act4.rippleTimes.length - 1;
          const maxR = isSixth ? 540 : 390;
          const p = clamp(dt / (isSixth ? 1.5 : 1.35), 0, 1);
          const e = easeOutQuint(p);
          return (
            <circle
              key={`rip-${idx}`}
              cx={selfX}
              cy={selfY}
              r={46 + e * maxR}
              fill="none"
              stroke={isSixth ? TOKENS.accentBlue : 'rgba(96,205,255,0.75)'}
              strokeWidth={isSixth ? 3.2 * (1 - p * 0.6) : 2.2 * (1 - p * 0.7)}
              strokeOpacity={(1 - p) * (isSixth ? 0.95 : 0.75)}
            />
          );
        })}

        {/* S4-2: Luminous Connection Beam from Self-Hosted Server back to Self Ring */}
        {serverLit && (
          <>
            <line
              x1={serverX}
              y1={serverY}
              x2={lerp(serverX, selfX, beamProgress)}
              y2={serverY}
              stroke={TOKENS.accentBlue}
              strokeWidth={6}
              strokeOpacity={0.22}
            />
            <line
              x1={serverX}
              y1={serverY}
              x2={lerp(serverX, selfX, beamProgress)}
              y2={serverY}
              stroke="#FFFFFF"
              strokeWidth={2}
              strokeOpacity={0.85}
            />
          </>
        )}

        {/* S4-3: 6 Distant Ripples Touch Server -> Pull Lines & Ignite Friend Avatars */}
        {t >= act4.friendsArriveStart &&
          CLUSTER_FRIENDS.map((fr) => {
            const ft = t - (act4.friendsArriveStart + fr.arriveOffset);
            if (ft < 0) return null;
            const rad = (fr.angleDeg * Math.PI) / 180;
            const fx = serverX + Math.cos(rad) * fr.dist;
            const fy = serverY + Math.sin(rad) * fr.dist;

            // 0..0.38s: incoming ripple touches server; 0.38..0.85s: line shoots out & ignites friend avatar
            const lineP = easeOutExpo(clamp((ft - 0.15) / 0.42, 0, 1));
            const rippleInP = clamp(ft / 0.38, 0, 1);

            return (
              <g key={`fr-${fr.id}`}>
                {rippleInP < 1 && (
                  <circle
                    cx={fx}
                    cy={fy}
                    r={lerp(18, fr.dist, easeOutQuint(rippleInP))}
                    fill="none"
                    stroke={TOKENS.speakingAmber}
                    strokeWidth={1.8}
                    strokeOpacity={(1 - rippleInP) * 0.65}
                  />
                )}
                {lineP > 0 && (
                  <>
                    <line
                      x1={serverX}
                      y1={serverY}
                      x2={lerp(serverX, fx, lineP)}
                      y2={lerp(serverY, fy, lineP)}
                      stroke={TOKENS.speakingAmber}
                      strokeWidth={4.5}
                      strokeOpacity={0.2}
                    />
                    <line
                      x1={serverX}
                      y1={serverY}
                      x2={lerp(serverX, fx, lineP)}
                      y2={lerp(serverY, fy, lineP)}
                      stroke="#FFE7B3"
                      strokeWidth={1.5}
                      strokeOpacity={0.82}
                    />
                  </>
                )}
              </g>
            );
          })}
      </svg>

      {/* S4-2 Midpoint Easter Egg: Server Fingerprint Confirmed Micro-Spark */}
      {fpFlashP > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: (selfX + serverX) / 2,
            top: serverY - 34,
            transform: 'translate(-50%, -50%)',
            padding: '4px 10px',
            borderRadius: 6,
            background: 'rgba(15, 35, 28, 0.9)',
            border: `1px solid ${TOKENS.confirmedGreen}`,
            color: TOKENS.confirmedGreen,
            fontSize: 11,
            fontFamily: TOKENS.fontMono,
            opacity: fpFlashP,
            whiteSpace: 'nowrap',
          }}
        >
          ✓ 服务器指纹已确认 · 4A8F-C91E
        </div>
      )}

      {/* Self Circular Ring Node */}
      <div
        style={{
          position: 'absolute',
          left: selfX,
          top: selfY,
          transform: 'translate(-50%, -50%)',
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
          boxShadow: `0 0 0 3px #05070C, 0 0 0 5.5px ${TOKENS.accentBlue}, 0 0 42px rgba(96,205,255,0.35)`,
          zIndex: 20,
        }}
      >
        凉
      </div>

      {/* Independent Self-Hosted Server Node */}
      {serverLit && (
        <div
          style={{
            position: 'absolute',
            left: serverX,
            top: serverY,
            transform: `translate(-50%, -50%) scale(${serverPop})`,
            width: 82,
            height: 82,
            borderRadius: 20,
            background: 'linear-gradient(145deg, #1E293B 0%, #0F172A 100%)',
            border: `2px solid ${TOKENS.accentBlue}`,
            boxShadow: `0 0 48px rgba(96, 205, 255, 0.55)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            zIndex: 25,
          }}
        >
          {/* Minimalist Server Blade Icon */}
          <div style={{ width: 40, height: 10, borderRadius: 3, background: 'rgba(96,205,255,0.28)', border: '1px solid #60CDFF', display: 'flex', alignItems: 'center', paddingLeft: 5 }}>
            <span style={{ width: 4, height: 4, borderRadius: 2, background: TOKENS.confirmedGreen }} />
          </div>
          <div style={{ width: 40, height: 10, borderRadius: 3, background: 'rgba(96,205,255,0.18)', border: '1px solid rgba(96,205,255,0.6)', display: 'flex', alignItems: 'center', paddingLeft: 5 }}>
            <span style={{ width: 4, height: 4, borderRadius: 2, background: TOKENS.accentBlue }} />
          </div>
          <span style={{ fontSize: 10, color: TOKENS.accentBlue, fontFamily: TOKENS.fontMono, marginTop: 2 }}>SELF-HOST</span>
        </div>
      )}

      {/* S4-3 Ignited Friend Constellation Avatars */}
      {t >= act4.friendsArriveStart &&
        CLUSTER_FRIENDS.map((fr) => {
          const ft = t - (act4.friendsArriveStart + fr.arriveOffset + 0.45);
          if (ft < 0) return null;
          const sp = spring({ frame: Math.round(ft * fps), fps, config: SPRINGS.snappyPop });
          const rad = (fr.angleDeg * Math.PI) / 180;
          const fx = serverX + Math.cos(rad) * fr.dist;
          const fy = serverY + Math.sin(rad) * fr.dist;
          return (
            <div
              key={`fa-${fr.id}`}
              style={{
                position: 'absolute',
                left: fx,
                top: fy,
                transform: `translate(-50%, -50%) scale(${sp})`,
                width: 62,
                height: 62,
                borderRadius: '50%',
                background: fr.color,
                color: '#F2F0EC',
                fontSize: 24,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 0 2.5px ${TOKENS.speakingAmber}, 0 0 28px rgba(232,176,75,0.45)`,
                zIndex: 22,
              }}
            >
              {fr.initial}
            </div>
          );
        })}
    </div>
  );
};
