import React from 'react';
import { TOKENS } from '../../config/tokens';
import { AuthenticMemberNode } from './VoiceRingInnerPiece';

interface OuterMember {
  initial: string;
  name: string;
  color: string;
  angleDeg: number;
  speaking?: boolean;
  phase: number;
}

/** Exact 6 Outer Ring Members from p6-voice-11-speaking-1280.png (clockwise from 12:00) */
const OUTER_MEMBERS: OuterMember[] = [
  { initial: '老', name: '老周', color: TOKENS.avatars[3], angleDeg: -90, phase: 0.9 },
  { initial: '苏', name: '苏打水', color: TOKENS.avatars[4], angleDeg: -30, phase: 2.1 },
  { initial: '陈', name: '陈小北', color: TOKENS.avatars[0], angleDeg: 30, phase: 3.3 },
  { initial: 'K', name: 'Kite', color: TOKENS.avatars[1], angleDeg: 90, phase: 4.5 },
  { initial: '夜', name: '夜航西飞', color: TOKENS.avatars[4], angleDeg: 150, phase: 5.1 },
  { initial: '米', name: '米粒', color: TOKENS.avatars[2], angleDeg: 210, speaking: true, phase: 1.4 },
];

export interface VoiceRingOuterPieceProps {
  frame?: number;
  liveIntensity?: number;
}

/**
 * 1:1 Authentic Dynamic Concentric Voice Ring — 6 Outer Ring Members (560 x 548).
 * Fits concentrically around VoiceRingInnerPiece at radius 228px so all 11 members
 * (1 center + 4 inner + 6 outer) match p6-voice-11-speaking-1280.png pixel-for-pixel.
 */
export const VoiceRingOuterPiece: React.FC<VoiceRingOuterPieceProps> = ({
  frame = 0,
  liveIntensity = 1,
}) => {
  const cx = 280;
  const cy = 274;
  const outerR = 228;

  return (
    <div style={{ width: 560, height: 548, position: 'relative' }}>
      {OUTER_MEMBERS.map((m) => {
        const rad = (m.angleDeg * Math.PI) / 180;
        const x = cx + Math.cos(rad) * outerR;
        const y = cy + Math.sin(rad) * outerR;
        const lvl = m.speaking
          ? liveIntensity * (0.48 + 0.52 * Math.abs(Math.sin(frame * 0.13 + m.phase)))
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
