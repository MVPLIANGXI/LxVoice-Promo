import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { PROMO_TIMELINE } from '../config/masterTimeline';
import { Act1AndTransA } from './Act1AndTransA';
import { Act2AndTransB } from './Act2AndTransB';
import { Act3VoiceCore } from './Act3VoiceCore';
import { Act4AndOutro } from './Act4AndOutro';
import { MasterAudio } from './MasterAudio';

/**
 * Full 90.20s LXV (Lxvoice) Master Promotional Video.
 * Strictly locked to Velvet Orbit.wav (120.000 BPM, t0 = 0.450s, 44 bars):
 *   0:00.00 – 0:18.45 : Act 1 (Multi-Cursor Assembly) + Transition A (Light/Dark Sweep)
 *   0:18.45 – 0:42.45 : Act 2 (4 Modules, Light-Cone Cylinder, 0.25s Cuts, Maze -> Particle Dissolve, 360° Flip) + Transition B
 *   0:42.45 – 1:06.45 : Act 3 (FocalRing, 5 -> 16 Dual Ring Macro, Poke/Volume, 50-Dot Crowd, 1:04.45 Deep-Sea Mute)
 *   1:06.45 – 1:30.20 : Act 4 (osu! Ripples, Self-Hosted Server Cluster, Occluded 3D Earth) + Outro (Jelly LXV Logo)
 */
export const MasterPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let scene: React.ReactNode;
  if (t < PROMO_TIMELINE.act2.start) {
    scene = <Act1AndTransA />;
  } else if (t < PROMO_TIMELINE.act3.start) {
    scene = <Act2AndTransB />;
  } else if (t < PROMO_TIMELINE.act4.start) {
    scene = <Act3VoiceCore />;
  } else {
    scene = <Act4AndOutro />;
  }

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden', backgroundColor: '#09090B' }}>
      <MasterAudio />
      {scene}
    </div>
  );
};
