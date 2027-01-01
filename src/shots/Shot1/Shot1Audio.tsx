import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SHOT1_TIMELINE } from '../../config/timeline';

/**
 * Exact frame-synchronized SFX track for Shot 1.
 * Reads pre-synthesized studio WAV files from public/sfx/.
 */
export const Shot1Audio: React.FC = () => {
  const { beat1, beat2, beat4, beat5, beat6 } = SHOT1_TIMELINE;

  return (
    <>
      {/* Beat 1: Base acrylic panel click */}
      <Sequence from={beat1.basePanelPopFrame} durationInFrames={12}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.85} />
      </Sequence>

      {/* Beat 1: Rhythmic scattered UI element pop clicks */}
      {beat1.piecePopFrames.map((f, idx) => (
        <Sequence key={`pop-sfx-${idx}`} from={f} durationInFrames={10}>
          <Audio src={staticFile('sfx/click.wav')} volume={0.58 + (idx % 3) * 0.08} playbackRate={0.95 + idx * 0.03} />
        </Sequence>
      ))}

      {/* Beat 2: Tense tremor charge riser */}
      <Sequence from={beat2.shakeStart} durationInFrames={46}>
        <Audio src={staticFile('sfx/riser_shake.wav')} volume={0.82} />
      </Sequence>

      {/* Beat 2: Frame 182 floral explosion sub-bass + glass scatter */}
      <Sequence from={beat2.boomFrame} durationInFrames={68}>
        <Audio src={staticFile('sfx/boom.wav')} volume={0.95} />
      </Sequence>

      {/* Beat 4: 5 hard-cut magnetic lock-in snaps */}
      {beat4.cuts.map((cut, idx) => (
        <Sequence
          key={`snap-sfx-${cut.id}`}
          from={cut.startFrame + cut.snapOffset}
          durationInFrames={14}
        >
          <Audio src={staticFile('sfx/snap.wav')} volume={0.88} playbackRate={0.96 + idx * 0.035} />
        </Sequence>
      ))}

      {/* Beat 5: Time-reversal implosion vortex */}
      <Sequence from={beat5.rewindAudioFrame} durationInFrames={110}>
        <Audio src={staticFile('sfx/rewind.wav')} volume={0.86} />
      </Sequence>

      {/* Beat 6: Clean poised final confirmation micro-click + frosted glass chord tail */}
      <Sequence from={beat6.finalClickFrame} durationInFrames={60}>
        <Audio src={staticFile('sfx/final_click.wav')} volume={0.9} />
      </Sequence>
    </>
  );
};
