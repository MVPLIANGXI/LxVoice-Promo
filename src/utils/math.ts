import { random } from 'remotion';

export interface Vec2 {
  x: number;
  y: number;
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpVec2(a: Vec2, b: Vec2, t: number): Vec2 {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
  };
}

/** Deterministic random number in [min, max) using Remotion's random(seed) */
export function randRange(seed: string, min: number, max: number): number {
  return min + random(seed) * (max - min);
}

/** Sharp fast-in slow-out quintic easing (AE Graph Editor expo/quint feel) */
export function easeOutQuint(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 5);
}

export function easeOutExpo(t: number): number {
  const c = clamp(t, 0, 1);
  return c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
}

export function easeInExpo(t: number): number {
  const c = clamp(t, 0, 1);
  return c === 0 ? 0 : Math.pow(2, 10 * c - 10);
}

export function easeInOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeInOutQuart(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 8 * c * c * c * c : 1 - Math.pow(-2 * c + 2, 4) / 2;
}

/** Sharp ease-out with subtle elastic overshoot (no sluggish wobble) */
export function easeOutBack(t: number, overshoot = 1.45): number {
  const c = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + overshoot * Math.pow(c - 1, 2);
}

/** Evaluate a quadratic Bezier curve at parameter t in [0, 1] */
export function quadBezier(p0: Vec2, p1: Vec2, p2: Vec2, t: number): Vec2 {
  const c = clamp(t, 0, 1);
  const u = 1 - c;
  return {
    x: u * u * p0.x + 2 * u * c * p1.x + c * c * p2.x,
    y: u * u * p0.y + 2 * u * c * p1.y + c * c * p2.y,
  };
}

/** Evaluate a cubic Bezier curve at parameter t in [0, 1] */
export function cubicBezierPoint(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const c = clamp(t, 0, 1);
  const u = 1 - c;
  const u2 = u * u;
  const c2 = c * c;
  return {
    x: u2 * u * p0.x + 3 * u2 * c * p1.x + 3 * u * c2 * p2.x + c2 * c * p3.x,
    y: u2 * u * p0.y + 3 * u2 * c * p1.y + 3 * u * c2 * p2.y + c2 * c * p3.y,
  };
}
