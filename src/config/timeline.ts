/**
 * Central frame timeline configuration for LXV Promo.
 * All frame timings live here so pacing can be tuned from a single place.
 * Base spec: 1920x1080 @ 60fps.
 */

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 60,
} as const;

export const SHOT1_TIMELINE = {
  /** Total duration: 10.5s @ 60fps */
  durationInFrames: 630,

  /** Beat 1: Dark Void Click & Scattered UI Elements (0.0s – 1.8s) */
  beat1: {
    start: 0,
    end: 108,
    basePanelPopFrame: 12,
    /** Rhythmic click pop-in frames for the 8 authentic LXV UI pieces */
    piecePopFrames: [30, 39, 48, 57, 66, 75, 84, 94] as const,
  },

  /** Beat 2: Default Windows Cursor Charge & Floral Explosion (1.8s – 3.2s) */
  beat2: {
    start: 108,
    end: 192,
    cursorEnterStart: 108,
    cursorCenterFrame: 140,
    shakeStart: 140,
    shakeEnd: 182,
    /** High-energy explosion peak frame */
    boomFrame: 182,
    /** RGB chromatic aberration & radial blur flash window (4 frames) */
    aberrationFrames: 4,
  },

  /** Beat 3: 3D Oblique Perspective Multi-Cursor Assembly (3.2s – 5.2s) */
  beat3: {
    start: 192,
    end: 312,
    /** Camera swings into 3D oblique perspective */
    cameraTiltStart: 192,
    cameraTiltSettled: 224,
    /** Lead cursors swoop to scattered pieces & grab them */
    grabWindowStart: 204,
    grabWindowEnd: 238,
    /** Cursors drag pieces along Bezier paths into acrylic board slots */
    dragWindowStart: 226,
    dragWindowEnd: 306,
  },

  /** Beat 4: 5 Hard-Cut Centered Locked-Cursor Close-Ups (5.2s – 7.4s) */
  beat4: {
    start: 312,
    end: 444,
    cuts: [
      {
        id: 'cut-channels',
        pieceId: 'channelList',
        label: 'CHANNEL TREE',
        cursorColor: '#22D3EE', // Electric Cyan
        startFrame: 312,
        endFrame: 338, // 26 frames (~0.43s)
        snapOffset: 14,
      },
      {
        id: 'cut-inner-ring',
        pieceId: 'voiceRingInner',
        label: 'VOICE RING CORE',
        cursorColor: '#F59E0B', // Warm Amber
        startFrame: 338,
        endFrame: 364, // 26 frames
        snapOffset: 14,
      },
      {
        id: 'cut-controls',
        pieceId: 'voiceControlBar',
        label: 'VOICE CONTROL BAR',
        cursorColor: '#F43F5E', // Neon Rose Pink
        startFrame: 364,
        endFrame: 391, // 27 frames
        snapOffset: 15,
      },
      {
        id: 'cut-modules',
        pieceId: 'moduleRail',
        label: 'HEX MODULE RAIL',
        cursorColor: '#A855F7', // Vivid Violet
        startFrame: 391,
        endFrame: 417, // 26 frames
        snapOffset: 14,
      },
      {
        id: 'cut-outer-ring',
        pieceId: 'voiceRingOuter',
        label: 'CONCENTRIC RING',
        cursorColor: '#4ADE80', // Neon Green
        startFrame: 417,
        endFrame: 444, // 27 frames
        snapOffset: 15,
      },
    ] as const,
  },

  /** Beat 5: Time-Reversal Implosion & Swirl Collapse (7.4s – 9.2s) */
  beat5: {
    start: 444,
    end: 552,
    rewindAudioFrame: 444,
    /** Cursors finish spiraling into center and fuse back into default white cursor */
    collapseEndFrame: 542,
    remergeFlashFrame: 540,
  },

  /** Beat 6: Micro-Click, Frosted Glass Sheen & Hero Lockup (9.2s – 10.5s) */
  beat6: {
    start: 552,
    end: 630,
    finalClickFrame: 560,
    floatStartFrame: 562,
    glassSheenStart: 566,
    glassSheenEnd: 614,
  },
} as const;

/** Shared spring physics presets — crisp AE MG feel, never sluggish or linear */
export const SPRINGS = {
  snappyPop: { damping: 14, stiffness: 260, mass: 0.75 },
  magneticSnap: { damping: 13, stiffness: 320, mass: 0.65 },
  panelFloat: { damping: 18, stiffness: 140, mass: 0.9 },
  cameraMove: { damping: 20, stiffness: 160, mass: 1.0 },
  burstOut: { damping: 16, stiffness: 190, mass: 0.8 },
} as const;
