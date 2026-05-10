export const cn = (...classes: (string | undefined | false | null)[]) =>
  classes.filter(Boolean).join(' ');

export const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max);

export const lerp = (a: number, b: number, t: number) =>
  a + (b - a) * t;

export const mapRange = (
  val: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) => ((val - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
