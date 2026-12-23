import { Color, read, toHex } from './color';

/** Not seeing red, green or blue the way most people do. */
export type ColorVision = 'protanopia' | 'deuteranopia' | 'tritanopia';

type Matrix = readonly (readonly [number, number, number])[];

/** From Machado, Oliveira and Fernandes (2009), for people who miss one kind of cone. */
const SEEN: Readonly<Record<ColorVision, Matrix>> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

/** What a color looks like to somebody with that kind of eyes. */
export function asSeenWith(vision: ColorVision, hex: string): string {
  const [red, green, blue] = multiply(SEEN[vision], linear(read(hex))).map(
    (light) => fromLinear(Math.min(Math.max(light, 0), 1)) * 255,
  );
  return toHex({ red, green, blue, alpha: 1 });
}

/**
 * How different two colors look: 0 for the same, about 1 for black and white.
 * Below 0.1, people mix them up unless they see them side by side.
 */
export function colorDistance(one: string, other: string): number {
  const [first, second] = [toLab(one), toLab(other)];
  return Math.hypot(...first.map((value, index) => value - second[index]));
}

/** Oklab, where the same distance looks equally different everywhere. */
function toLab(hex: string): readonly number[] {
  const cones = multiply(
    [
      [0.4122214708, 0.5363325363, 0.0514459929],
      [0.2119034982, 0.6806995451, 0.1073969566],
      [0.0883024619, 0.2817188376, 0.6299787005],
    ],
    linear(read(hex)),
  ).map(Math.cbrt);
  return multiply(
    [
      [0.2104542553, 0.793617785, -0.0040720468],
      [1.9779984951, -2.428592205, 0.4505937099],
      [0.0259040371, 0.7827717662, -0.808675766],
    ],
    cones,
  );
}

const multiply = (matrix: Matrix, [a, b, c]: readonly number[]) =>
  matrix.map(([x, y, z]) => x * a + y * b + z * c);

const linear = ({ red, green, blue }: Color) =>
  [red, green, blue].map((channel) => {
    const share = channel / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });

const fromLinear = (light: number) =>
  light <= 0.0031308 ? light * 12.92 : 1.055 * light ** (1 / 2.4) - 0.055;
