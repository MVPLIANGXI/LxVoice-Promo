import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { PROMO_TIMELINE, secToFrame } from '../config/masterTimeline';

/**
 * Full 90.20s master audio mix:
 * - Velvet Orbit.wav (48kHz stereo PCM, 120.000 BPM, t0 = 0.450s)
 * - Tactile, restrained SFX cues carefully balanced underneath Velvet Orbit so the music shines
 */
export const MasterAudio: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (sec: number) => secToFrame(sec, fps);
  const { act1, transA, act2, transB, act3, act4, outro } = PROMO_TIMELINE;

  return (
    <>
      {/* Main BGM: Velvet Orbit (full 90.20s) */}
      <Audio src={staticFile('audio/velvet-orbit-clean.wav')} volume={0.86} />

      {/* ===== ACT 1 SFX ===== */}
      <Sequence from={f(act1.basePop)} durationInFrames={f(0.15)}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.55} />
      </Sequence>
      {act1.piecePops.map((sec, idx) => (
        <Sequence key={`a1-pop-${idx}`} from={f(sec)} durationInFrames={f(0.15)}>
          <Audio src={staticFile('sfx/click.wav')} volume={0.36 + (idx % 3) * 0.05} playbackRate={0.96 + idx * 0.025} />
        </Sequence>
      ))}
      <Sequence from={f(act1.shakeStart)} durationInFrames={f(1.05)}>
        <Audio src={staticFile('sfx/riser_shake.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={f(act1.boomAt)} durationInFrames={f(1.0)}>
        <Audio src={staticFile('sfx/boom.wav')} volume={0.62} />
      </Sequence>
      {act1.quickCuts.map((cut, idx) => (
        <Sequence key={`a1-snap-${cut.id}`} from={f(cut.snapAt)} durationInFrames={f(0.22)}>
          <Audio src={staticFile('sfx/snap.wav')} volume={0.58} playbackRate={0.96 + idx * 0.04} />
        </Sequence>
      ))}
      <Sequence from={f(act1.rewindStart)} durationInFrames={f(2.0)}>
        <Audio src={staticFile('sfx/rewind.wav')} volume={0.52} />
      </Sequence>

      {/* ===== TRANSITION A SFX ===== */}
      <Sequence from={f(transA.lightSweepInStart)} durationInFrames={f(0.6)}>
        <Audio src={staticFile('sfx/whoosh_light.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={f(transA.lightSweepBackStart)} durationInFrames={f(0.6)}>
        <Audio src={staticFile('sfx/whoosh_light.wav')} volume={0.38} playbackRate={1.12} />
      </Sequence>
      <Sequence from={f(transA.hexClickAt)} durationInFrames={f(0.15)}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.52} />
      </Sequence>

      {/* ===== ACT 2 SFX ===== */}
      <Sequence from={f(act2.paperPullStart)} durationInFrames={f(0.6)}>
        <Audio src={staticFile('sfx/whoosh_light.wav')} volume={0.46} playbackRate={0.92} />
      </Sequence>
      {/* Rapid 0.25s flash-cut subtle micro clicks on alternating half-beats */}
      {[0, 0.5, 1.0, 1.5, 2.0, 2.5].map((off, idx) => (
        <Sequence key={`a2-fc-${idx}`} from={f(act2.rapidCutStart + off)} durationInFrames={f(0.14)}>
          <Audio src={staticFile('sfx/click.wav')} volume={0.3} playbackRate={1.06 + idx * 0.04} />
        </Sequence>
      ))}
      {/* 99% alert flip + Telegram particle evaporation at 32.45s */}
      <Sequence from={f(act2.evaporateAt)} durationInFrames={f(1.2)}>
        <Audio src={staticFile('sfx/evaporate.wav')} volume={0.62} />
      </Sequence>
      {/* 360° card flip whoosh */}
      <Sequence from={f(act2.flipStart)} durationInFrames={f(0.6)}>
        <Audio src={staticFile('sfx/whoosh_light.wav')} volume={0.42} playbackRate={0.85} />
      </Sequence>

      {/* ===== TRANSITION B SFX ===== */}
      <Sequence from={f(transB.start)} durationInFrames={f(0.6)}>
        <Audio src={staticFile('sfx/whoosh_light.wav')} volume={0.38} playbackRate={1.05} />
      </Sequence>
      <Sequence from={f(transB.clickChannelAt)} durationInFrames={f(0.14)}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={f(transB.clickJoinAt)} durationInFrames={f(0.14)}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.55} />
      </Sequence>

      {/* ===== ACT 3 SFX ===== */}
      <Sequence from={f(act3.focalGreenAt)} durationInFrames={f(0.5)}>
        <Audio src={staticFile('sfx/join_chime.wav')} volume={0.56} />
      </Sequence>
      <Sequence from={f(act3.cardOpenAt)} durationInFrames={f(0.14)}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={f(act3.pokeClickAt)} durationInFrames={f(0.4)}>
        <Audio src={staticFile('sfx/poke_cue.wav')} volume={0.62} />
      </Sequence>
      <Sequence from={f(act3.deepMuteAt)} durationInFrames={f(0.5)}>
        <Audio src={staticFile('sfx/deep_mute.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={f(act3.leaveVoiceAt)} durationInFrames={f(0.15)}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.34} playbackRate={0.8} />
      </Sequence>

      {/* ===== ACT 4 SFX ===== */}
      {act4.rippleTimes.map((sec, idx) => (
        <Sequence key={`a4-rip-${idx}`} from={f(sec)} durationInFrames={f(0.55)}>
          <Audio src={staticFile('sfx/ripple_ping.wav')} volume={0.34 + idx * 0.03} playbackRate={0.94 + idx * 0.04} />
        </Sequence>
      ))}
      <Sequence from={f(act4.serverHitAt)} durationInFrames={f(0.55)}>
        <Audio src={staticFile('sfx/join_chime.wav')} volume={0.52} />
      </Sequence>

      {/* ===== OUTRO SFX ===== */}
      <Sequence from={f(outro.morphAvatarAt)} durationInFrames={f(0.55)}>
        <Audio src={staticFile('sfx/snap.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={f(outro.logoLockAt)} durationInFrames={f(0.8)}>
        <Audio src={staticFile('sfx/logo_jelly.wav')} volume={0.58} />
      </Sequence>
    </>
  );
};
