import React from 'react';
import { TitleBarPiece } from './TitleBarPiece';
import { ServerHeaderPiece } from './ServerHeaderPiece';
import { ChannelListPiece } from './ChannelListPiece';
import { ModuleRailPiece } from './ModuleRailPiece';
import { BoardHeaderPiece } from './BoardHeaderPiece';
import { VoiceRingInnerPiece } from './VoiceRingInnerPiece';
import { VoiceRingOuterPiece } from './VoiceRingOuterPiece';
import { VoiceControlBarPiece } from './VoiceControlBarPiece';

export type LxvPieceId =
  | 'titleBar'
  | 'serverHeader'
  | 'channelList'
  | 'moduleRail'
  | 'boardHeader'
  | 'voiceRingInner'
  | 'voiceRingOuter'
  | 'voiceControlBar';

export const renderLxvPiece = (
  id: LxvPieceId,
  frame: number,
  liveIntensity: number,
): React.ReactNode => {
  switch (id) {
    case 'titleBar':
      return <TitleBarPiece />;
    case 'serverHeader':
      return <ServerHeaderPiece />;
    case 'channelList':
      return <ChannelListPiece />;
    case 'moduleRail':
      return <ModuleRailPiece />;
    case 'boardHeader':
      return <BoardHeaderPiece />;
    case 'voiceRingInner':
      return <VoiceRingInnerPiece frame={frame} liveIntensity={liveIntensity} />;
    case 'voiceRingOuter':
      return <VoiceRingOuterPiece frame={frame} liveIntensity={liveIntensity} />;
    case 'voiceControlBar':
      return <VoiceControlBarPiece />;
  }
};
