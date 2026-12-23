/** In centimeters: how wide, how high and how deep. */
export interface Size {
  readonly width: number;
  readonly height: number;
  readonly depth: number;
}

export interface FitIn {
  /** What it measures the way it fits best. */
  readonly as: Size;
  /** How much is left in the tightest direction. Below 0, that much is missing. */
  readonly left: number;
  /** Which direction that is. */
  readonly tightest: keyof Size;
  /** Not the way it stands there normally. */
  readonly isTurned: boolean;
}

export interface Rules {
  /** It may lie on its side. Turning it around where it stands is always fine. */
  readonly turns: boolean;
  /** What has to stay free on every side. */
  readonly gap: number;
}

/** The best way to put something into a space, also when none is good enough. */
export function fitInto(size: Size, space: Size, rules: Rules): FitIn {
  return best(size, waysOf(size, rules.turns), space, rules.gap);
}

/**
 * The best way to carry something through an opening. How long it is in the
 * direction it moves doesn't matter, so any side can go first.
 */
export function fitThrough(
  size: Size,
  opening: Pick<Size, 'width' | 'height'>,
  rules: Rules,
): FitIn {
  const space = { ...opening, depth: Infinity };
  return best(size, waysOf(size, rules.turns), space, rules.gap);
}

function best(
  size: Size,
  ways: readonly Size[],
  space: Size,
  gap: number,
): FitIn {
  const [first, ...others] = ways.map((as): FitIn => {
    const left = (side: keyof Size) => space[side] - as[side] - 2 * gap;
    const tightest = SIDES.reduce((one, other) =>
      left(other) < left(one) ? other : one,
    );
    return {
      as,
      tightest,
      left: Math.round(left(tightest) * 10) / 10,
      isTurned: as !== size,
    };
  });
  // Only turn it when that helps.
  return others.reduce(
    (one, other) => (one.left < 0 && other.left > one.left ? other : one),
    first,
  );
}

const SIDES = ['width', 'height', 'depth'] as const;

/** As it stands, turned around, and then lying in every possible way. */
function waysOf(size: Size, turns: boolean): readonly Size[] {
  const { width: w, height: h, depth: d } = size;
  const around = { width: d, height: h, depth: w };
  if (!turns) return [size, around];
  const lying = [
    [h, w, d],
    [d, w, h],
    [w, d, h],
    [h, d, w],
  ].map(([width, height, depth]) => ({ width, height, depth }));
  return [size, around, ...lying];
}
