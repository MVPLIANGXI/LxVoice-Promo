import React from 'react';
import { Composition } from 'remotion';
import { MASTER_VIDEO } from './config/masterTimeline';
import { SHOT1_TIMELINE, VIDEO_CONFIG } from './config/timeline';
import { MasterPromo } from './promo/MasterPromo';
import { Shot1 } from './shots/Shot1';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LXV-Promo-Master"
        component={MasterPromo}
        durationInFrames={MASTER_VIDEO.durationInFrames}
        fps={MASTER_VIDEO.fps}
        width={MASTER_VIDEO.width}
        height={MASTER_VIDEO.height}
      />
      <Composition
        id="Shot1-MultiCursorAssembly"
        component={Shot1}
        durationInFrames={SHOT1_TIMELINE.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
