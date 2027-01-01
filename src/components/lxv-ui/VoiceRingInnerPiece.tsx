import React from 'react';
import { TOKENS } from '../../config/tokens';

export interface AuthenticMemberNodeProps {
  initial: string;
  name: string;
  bgColor: string;
  diameter: number;
  isSelf?: boolean;
  speaking?: boolean;
  speakingLevel?: number;
}

/**
 * 1:1 Authentic Lxvoice VoiceMemberNode.
 * Matches p6-voice-11-speaking-1280.png & tree-speaking-1280x720.png:
 * - Self node: 88px sky-blue circle (#4BB4F5) with dark initial + crisp #60CDFF outer self ring
 * - Remote node: 72px low-saturation circle + off-white initial (#F2F0EC)
 * - Speaking state: warm amber (#E8B04B) crisp ring + soft amber outer glow + tiny bottom-right mic icon + subtle scale
 */
export const AuthenticMemberNode: React.FC<AuthenticMemberNodeProps> = ({
  initial,
  name,
  bgColor,
  diameter,
  isSelf = false,
  speaking = false,
  speakingLevel = 0,
}) => {
  const scale = speaking ? 1 + 0.032 * speakingLevel : 1;
  const glowSpread = 4 + speakingLevel * 6;
  const glowAlpha = 0.28 + speakingLevel * 0.34;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `scale(${scale})`,
        fontFamily: TOKENS.fontSans,
      }}
    >
      <div
        style={{
          width: diameter,
          height: diameter,
          borderRadius: '50%',
          background: bgColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isSelf ? 34 : 28,
          fontWeight: 500,
          color: isSelf ? '#10100E' : '#F2F0EC',
          position: 'relative',
          boxShadow: speaking
            ? `0 0 0 2.6px ${TOKENS.speakingAmber}, 0 0 0 ${2.6 + glowSpread}px rgba(232, 176, 75, ${glowAlpha})`
            : isSelf
              ? `0 0 0 2.5px #1C1E21, 0 0 0 4.5px ${TOKENS.accentBlue}`
              : 'none',
        }}
      >
        {initial}

        {/* Tiny bottom-right microphone badge when speaking (exact p6-voice-11-speaking-1280.png) */}
        {speaking && (
          <div
            style={{
              position: 'absolute',
              right: -2,
              bottom: -2,
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: 'rgba(30, 32, 36, 0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255, 255, 255, 0.85)',
            }}
          >
            <svg width="10" height="10" viewBox="0 0 20 20" fill="none">
              <rect x="7" y="2.8" width="6" height="9.4" rx="3" stroke="currentColor" strokeWidth="1.9" />
              <path d="M4.5 9.8A5.5 5.5 0 0 0 15.5 9.8M10 15.3V17.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </div>
        )}
      </div>

      <span
        style={{
          marginTop: 5,
          fontSize: 12.5,
          color: TOKENS.textPrimary,
          whiteSpace: 'nowrap',
        }}
      >
        {name}
      </span>
    </div>
  );
};

interface InnerMember {
  initial: string;
  name: string;
  color: string;
  angleDeg: number;
  speaking?: boolean;
  phase: number;
}

const INNER_MEMBERS: InnerMember[] = [
  { initial: '小', name: '小明', color: TOKENS.avatars[4], angleDeg: -90, speaking: true, phase: 0.4 },
  { initial: '阿', name: '阿澈', color: TOKENS.avatars[2], angleDeg: 0, phase: 1.7 },
  { initial: '林', name: '林一', color: TOKENS.avatars[4], angleDeg: 90, phase: 2.8 },
  { initial: 'N', name: 'Nara', color: TOKENS.avatars[0], angleDeg: 180, phase: 4.1 },
];

export interface VoiceRingInnerPieceProps {
  frame?: number;
  liveIntensity?: number;
}

/**
 * 1:1 Authentic Dynamic Concentric Voice Ring — Center Self Node + 4 Inner Ring Members (380 x 380).
 * Exact 11-member inner geometry from p6-voice-11-speaking-1280.png:
 * Center: 凉席 (88px sky-blue + accent self ring)
 * Inner 4 at radius 132px: 小明 (12:00 speaking), 阿澈 (3:00), 林一 (6:00), Nara (9:00)
 */
export const VoiceRingInnerPiece: React.FC<VoiceRingInnerPieceProps> = ({
  frame = 0,
  liveIntensity = 1,
}) => {
  const cx = 190;
  const cy = 190;
  const innerR = 116;

  return (
    <div style={{ width: 380, height: 380, position: 'relative' }}>
      {/* Center Self Node ("凉席") */}
      <div
        style={{
          position: 'absolute',
          left: cx,
          top: cy,
          transform: 'translate(-50%, -44%)',
        }}
      >
        <AuthenticMemberNode
          initial="凉"
          name="凉席"
          bgColor={TOKENS.selfDiscBg}
          diameter={88}
          isSelf
        />
      </div>

      {/* 4 Inner Ring Members */}
      {INNER_MEMBERS.map((m) => {
        const rad = (m.angleDeg * Math.PI) / 180;
        const x = cx + Math.cos(rad) * innerR;
        const y = cy + Math.sin(rad) * innerR;
        const lvl = m.speaking
          ? liveIntensity * (0.45 + 0.55 * Math.abs(Math.sin(frame * 0.14 + m.phase)))
          : 0;

        return (
          <div
            key={m.name}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: 'translate(-50%, -44%)',
            }}
          >
            <AuthenticMemberNode
              initial={m.initial}
              name={m.name}
              bgColor={m.color}
              diameter={72}
              speaking={m.speaking}
              speakingLevel={lvl}
            />
          </div>
        );
      })}
    </div>
  );
};
