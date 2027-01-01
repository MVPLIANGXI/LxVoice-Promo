#!/usr/bin/env node
/**
 * Complete procedural studio-grade WAV SFX synthesizer for the 90.20s LXV Master Promo.
 * Zero external dependencies — deterministic PRNG, 48 kHz 16-bit Stereo PCM (matching Velvet Orbit.wav).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', 'public', 'sfx');
const SAMPLE_RATE = 48000;

fs.mkdirSync(OUT_DIR, { recursive: true });

function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function softClip(x) {
  return Math.tanh(x);
}

function writeStereoWav(filename, durationSec, renderSample) {
  const numFrames = Math.floor(SAMPLE_RATE * durationSec);
  const left = new Float32Array(numFrames);
  const right = new Float32Array(numFrames);

  for (let i = 0; i < numFrames; i++) {
    const t = i / SAMPLE_RATE;
    const [l, r] = renderSample(t, i, numFrames);
    left[i] = l;
    right[i] = r;
  }

  let peak = 0;
  for (let i = 0; i < numFrames; i++) {
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  }
  const gain = peak > 0.88 ? 0.85 / peak : 1.0;
  const fadeSamples = Math.min(Math.floor(SAMPLE_RATE * 0.003), Math.floor(numFrames / 8));

  const dataSize = numFrames * 4;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    let env = 1.0;
    if (i < fadeSamples) env = i / fadeSamples;
    if (i > numFrames - fadeSamples) env = (numFrames - i) / fadeSamples;

    const lSample = Math.max(-1, Math.min(1, softClip(left[i] * gain) * env));
    const rSample = Math.max(-1, Math.min(1, softClip(right[i] * gain) * env));
    buffer.writeInt16LE(Math.round(lSample * 32767), offset);
    buffer.writeInt16LE(Math.round(rSample * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(path.join(OUT_DIR, filename), buffer);
  console.log(`Generated ${filename} (${durationSec.toFixed(2)}s)`);
}

// 1. click.wav — Crisp tactile mechanical micro-switch click
{
  const rng = createRng(1001);
  let lp = 0;
  writeStereoWav('click.wav', 0.085, (t) => {
    const noise = rng() * 2 - 1;
    lp += (noise - lp) * 0.42;
    const hp = noise - lp;
    const body = Math.sin(2 * Math.PI * (2600 * Math.exp(-t * 55) + 920) * t) * Math.exp(-t * 95) * 0.52;
    const transient = hp * Math.exp(-t * 270) * 0.8;
    const thump = Math.sin(2 * Math.PI * 240 * t) * Math.exp(-t * 140) * 0.34;
    const s = body + transient + thump;
    return [s * 0.98, s];
  });
}

// 2. riser_shake.wav — Tense escalating cursor tremor (1.05s)
{
  const rng = createRng(2002);
  let phaseMain = 0;
  let phaseHarm = 0;
  let phaseLfo = 0;
  let bp1 = 0;
  let bp2 = 0;
  const dur = 1.05;
  writeStereoWav('riser_shake.wav', dur, (t) => {
    const p = Math.min(1, t / dur);
    const intensity = Math.pow(p, 1.8);
    const freq = 160 + 660 * Math.pow(p, 2.2);
    const lfoFreq = 12 + 44 * Math.pow(p, 1.9);
    phaseMain += (2 * Math.PI * freq) / SAMPLE_RATE;
    phaseHarm += (2 * Math.PI * freq * 1.5) / SAMPLE_RATE;
    phaseLfo += (2 * Math.PI * lfoFreq) / SAMPLE_RATE;
    const tremor = 0.45 + 0.55 * Math.sin(phaseLfo);
    const tone = (Math.sin(phaseMain) * 0.55 + Math.sin(phaseHarm) * 0.25) * tremor;
    const n = rng() * 2 - 1;
    const cutoff = 0.08 + 0.36 * p;
    bp1 += cutoff * (n - bp1);
    bp2 += cutoff * (bp1 - bp2);
    const hiss = (bp1 - bp2) * 0.8 * intensity;
    const pan = Math.sin(phaseLfo * 0.5) * 0.3 * intensity;
    const env = Math.min(1, t / 0.05) * (1 - Math.pow(Math.max(0, (p - 0.96) / 0.04), 2));
    const core = (tone * 0.6 * (0.2 + 0.8 * intensity) + hiss) * env;
    return [core * (1 - pan), core * (1 + pan)];
  });
}

// 3. boom.wav — Sub punch + floral glass scatter (0.95s)
{
  const rng = createRng(3003);
  const chimes = Array.from({ length: 14 }, (_, idx) => ({
    delay: 0.004 + rng() * 0.08,
    freq: 1500 + rng() * 4200,
    decay: 10 + rng() * 14,
    pan: (idx / 13) * 2 - 1,
    amp: 0.08 + rng() * 0.08,
  }));
  let subPhase = 0;
  let noiseLp = 0;
  writeStereoWav('boom.wav', 0.95, (t) => {
    const subFreq = 40 + 130 * Math.exp(-t * 18);
    subPhase += (2 * Math.PI * subFreq) / SAMPLE_RATE;
    const sub = Math.sin(subPhase) * Math.exp(-t * 5.4) * Math.min(1, t / 0.004) * 0.9;
    const rawNoise = rng() * 2 - 1;
    noiseLp += (rawNoise - noiseLp) * 0.22;
    const impact = rawNoise * Math.exp(-t * 125) * 0.65 + noiseLp * Math.exp(-t * 14) * 0.4;
    let sL = 0;
    let sR = 0;
    for (const c of chimes) {
      const dt = t - c.delay;
      if (dt > 0) {
        const v = Math.sin(2 * Math.PI * c.freq * dt) * Math.exp(-dt * c.decay) * c.amp;
        sL += v * (0.5 - c.pan * 0.45);
        sR += v * (0.5 + c.pan * 0.45);
      }
    }
    return [sub + impact + sL * 1.3, sub + impact + sR * 1.3];
  });
}

// 4. snap.wav — Crisp magnetic lock-in latch (0.16s)
{
  const rng = createRng(4004);
  writeStereoWav('snap.wav', 0.16, (t) => {
    const noise = (rng() * 2 - 1) * Math.exp(-t * 280) * 0.45;
    const latch = Math.sin(2 * Math.PI * (1900 * Math.exp(-t * 45) + 620) * t) * Math.exp(-t * 90) * 0.38;
    const ping1 = Math.sin(2 * Math.PI * 1046.5 * t) * Math.exp(-t * 26) * 0.34;
    const ping2 = Math.sin(2 * Math.PI * 1568.0 * t) * Math.exp(-t * 34) * 0.22;
    const s = noise + latch + ping1 + ping2;
    return [s * 0.96, s];
  });
}

// 5. rewind.wav — Time-reversal vortex implosion (1.95s)
{
  const rng = createRng(5005);
  const dur = 1.95;
  const peakTime = 1.78;
  let phaseA = 0;
  let phaseB = 0;
  let lp = 0;
  writeStereoWav('rewind.wav', dur, (t) => {
    if (t <= peakTime) {
      const p = t / peakTime;
      const swell = Math.pow(p, 2.8);
      const fA = 135 + 1220 * Math.pow(p, 2.6);
      phaseA += (2 * Math.PI * fA) / SAMPLE_RATE;
      phaseB += (2 * Math.PI * fA * 1.498) / SAMPLE_RATE;
      const n = rng() * 2 - 1;
      lp += (0.04 + 0.5 * p * p) * (n - lp);
      const air = (n - lp) * swell * 0.52;
      const swirl = Math.sin(2 * Math.PI * (3 + 18 * p * p) * t) * 0.4 * (1 - p * 0.6);
      const combined = (Math.sin(phaseA) * 0.5 + Math.sin(phaseB) * 0.28) * swell * 0.68 + air;
      return [combined * (1 - swirl), combined * (1 + swirl)];
    }
    const dt = t - peakTime;
    const pop = Math.sin(2 * Math.PI * (920 * Math.exp(-dt * 35) + 180) * dt) * Math.exp(-dt * 32) * 0.72;
    const chime = Math.sin(2 * Math.PI * 1318.5 * dt) * Math.exp(-dt * 24) * 0.24;
    const s = pop + chime;
    return [s, s];
  });
}

// 6. final_click.wav — Poised confirmation micro-click + crystal glass tail (0.85s)
{
  const rng = createRng(6006);
  writeStereoWav('final_click.wav', 0.85, (t) => {
    const click =
      (rng() * 2 - 1) * Math.exp(-t * 300) * 0.42 +
      Math.sin(2 * Math.PI * (1800 * Math.exp(-t * 60) + 520) * t) * Math.exp(-t * 110) * 0.4;
    const tailEnv = Math.min(1, t / 0.015) * Math.exp(-t * 4.4);
    const padL = (Math.sin(2 * Math.PI * 523.25 * t) * 0.2 + Math.sin(2 * Math.PI * 783.99 * t) * 0.14) * tailEnv;
    const padR = (Math.sin(2 * Math.PI * 524.1 * t) * 0.2 + Math.sin(2 * Math.PI * 783.1 * t) * 0.14) * tailEnv;
    return [click + padL, click + padR];
  });
}

// 7. whoosh_light.wav — Silky airy Apple-keynote light sweep / 3D card flip whoosh (0.55s)
{
  const rng = createRng(7007);
  let bp1 = 0;
  let bp2 = 0;
  const dur = 0.55;
  writeStereoWav('whoosh_light.wav', dur, (t) => {
    const p = t / dur;
    const bell = Math.sin(p * Math.PI);
    const env = Math.pow(bell, 1.5);
    const n = rng() * 2 - 1;
    const cutoff = 0.05 + 0.22 * bell;
    bp1 += cutoff * (n - bp1);
    bp2 += cutoff * (bp1 - bp2);
    const air = (bp1 - bp2) * env * 1.15;
    const shimmer = Math.sin(2 * Math.PI * (640 + 480 * p) * t) * env * 0.12;
    const pan = (p * 2 - 1) * 0.45;
    return [(air + shimmer) * (1 - pan), (air + shimmer) * (1 + pan)];
  });
}

// 8. evaporate.wav — Telegram-style crystalline particle evaporation shimmer (1.15s)
{
  const rng = createRng(8008);
  const grains = Array.from({ length: 28 }, (_, i) => ({
    delay: rng() * 0.52,
    freq: 2100 + rng() * 5200,
    decay: 14 + rng() * 18,
    pan: rng() * 2 - 1,
    amp: 0.045 + rng() * 0.06,
  }));
  let hp = 0;
  writeStereoWav('evaporate.wav', 1.15, (t) => {
    const n = rng() * 2 - 1;
    hp += (n - hp) * 0.12;
    const dust = (n - hp) * Math.exp(-t * 3.8) * Math.min(1, t / 0.03) * 0.42;
    let l = dust * 0.95;
    let r = dust;
    for (const g of grains) {
      const dt = t - g.delay;
      if (dt > 0) {
        const v = Math.sin(2 * Math.PI * g.freq * dt) * Math.exp(-dt * g.decay) * g.amp;
        l += v * (0.5 - g.pan * 0.45);
        r += v * (0.5 + g.pan * 0.45);
      }
    }
    return [l, r];
  });
}

// 9. join_chime.wav — Clean warm Lxvoice channel-join ascending two-tone cue (0.45s)
{
  writeStereoWav('join_chime.wav', 0.45, (t) => {
    const n1 = Math.sin(2 * Math.PI * 587.33 * t) * Math.exp(-t * 11) * 0.42; // D5
    const dt2 = Math.max(0, t - 0.08);
    const n2 = t >= 0.08 ? Math.sin(2 * Math.PI * 880.0 * dt2) * Math.exp(-dt2 * 8.5) * 0.46 : 0; // A5
    const s = n1 + n2;
    return [s, s];
  });
}

// 10. poke_cue.wav — Playful crisp Lxvoice Voice Poke double-tap chime (0.34s)
{
  writeStereoWav('poke_cue.wav', 0.34, (t) => {
    const tap1 = Math.sin(2 * Math.PI * 987.77 * t) * Math.exp(-t * 26) * 0.48; // B5
    const dt2 = Math.max(0, t - 0.095);
    const tap2 = t >= 0.095 ? Math.sin(2 * Math.PI * 1318.51 * dt2) * Math.exp(-dt2 * 20) * 0.52 : 0; // E6
    const s = tap1 + tap2;
    return [s * 0.95, s];
  });
}

// 11. deep_mute.wav — Subtle muffled underwater acoustic seal (0.45s)
{
  let phase = 0;
  writeStereoWav('deep_mute.wav', 0.45, (t) => {
    const freq = 340 * Math.exp(-t * 8.5) + 72;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const body = Math.sin(phase) * Math.exp(-t * 6.5) * Math.min(1, t / 0.008) * 0.72;
    return [body, body];
  });
}

// 12. ripple_ping.wav — Pure glassy osu!/sonar ripple pulse (0.50s)
{
  writeStereoWav('ripple_ping.wav', 0.5, (t) => {
    const f1 = Math.sin(2 * Math.PI * 659.25 * t) * Math.exp(-t * 8.2) * 0.38;
    const f2 = Math.sin(2 * Math.PI * 1318.5 * t) * Math.exp(-t * 14.0) * 0.16;
    const s = (f1 + f2) * Math.min(1, t / 0.006);
    return [s, s];
  });
}

// 13. logo_jelly.wav — Playful squash-and-stretch pop + warm final blue/white logo chime (0.75s)
{
  writeStereoWav('logo_jelly.wav', 0.75, (t) => {
    const boingFreq = 320 + 420 * (1 - Math.exp(-t * 28));
    const pop = Math.sin(2 * Math.PI * boingFreq * t) * Math.exp(-t * 18) * 0.5;
    const chordEnv = Math.min(1, t / 0.02) * Math.exp(-t * 4.0);
    const chord =
      (Math.sin(2 * Math.PI * 523.25 * t) * 0.24 +
        Math.sin(2 * Math.PI * 659.25 * t) * 0.2 +
        Math.sin(2 * Math.PI * 783.99 * t) * 0.18 +
        Math.sin(2 * Math.PI * 1046.5 * t) * 0.12) *
      chordEnv;
    return [pop + chord, pop + chord * 0.98];
  });
}
