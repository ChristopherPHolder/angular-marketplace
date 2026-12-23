/** How light and colorful a picture is. 0 is how it was made, up to 100 either way. */
export interface ColorLook {
  readonly brightness: number;
  readonly contrast: number;
  readonly saturation: number;
  readonly warmth: number;
  /** Like an old print. Only from 0 up. */
  readonly fade: number;
}

export const PLAIN_LOOK: ColorLook = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
  fade: 0,
};

export interface NamedLook {
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly look: ColorLook;
}

const look = (label: string, changes: Partial<ColorLook>): NamedLook => ({
  label,
  look: { ...PLAIN_LOOK, ...changes },
});

/** To start from. Everything in them can still be changed. */
export const NAMED_LOOKS: readonly NamedLook[] = [
  look('As it is', {}),
  look('Clear', { brightness: 8, contrast: 22, saturation: 12 }),
  look('Vivid', { contrast: 18, saturation: 55 }),
  look('Warm', { brightness: 4, saturation: 10, warmth: 45 }),
  look('Cool', { contrast: 8, saturation: -10, warmth: -45 }),
  look('Soft', { brightness: 14, contrast: -22, saturation: -12, warmth: 10 }),
  look('Black and white', { contrast: 12, saturation: -100 }),
  look('Faded', { saturation: -25, warmth: 20, fade: 60 }),
];

/** What red, green and blue become, each from the three of them and a constant. */
type Rows = readonly (readonly [number, number, number, number])[];

/** How bright each color seems to people. */
const SEEN = [0.2126, 0.7152, 0.0722] as const;

/**
 * All of it in the 20 numbers of an `feColorMatrix`, so that the browser only
 * goes through the picture once.
 */
export function colorMatrix(look: ColorLook): readonly number[] {
  const light = 1 + (look.brightness / 100) * 0.6;
  const contrast = 1 + (look.contrast / 100) * 0.8;
  const color = 1 + look.saturation / 100;
  const warm = (look.warmth / 100) * 0.2;
  const fade = (look.fade / 100) * 0.35;

  const rows = [
    even(light, 0),
    even(contrast, (1 - contrast) / 2),
    [0, 1, 2].map((row) => [
      ...SEEN.map(
        (share, column) => share * (1 - color) + (row === column ? color : 0),
      ),
      0,
    ]) as unknown as Rows,
    diagonal([1 + warm, 1, 1 - warm], 0),
    even(1 - fade, fade * 0.7),
  ].reduce(after);

  return [
    ...rows.flatMap(([red, green, blue, constant]) => [
      red,
      green,
      blue,
      0,
      constant,
    ]),
    ...[0, 0, 0, 1, 0],
  ].map((number) => Number(number.toFixed(4)));
}

export const isSameLook = (one: ColorLook, other: ColorLook): boolean =>
  (Object.keys(PLAIN_LOOK) as (keyof ColorLook)[]).every(
    (part) => one[part] === other[part],
  );

const diagonal = (
  [red, green, blue]: readonly [number, number, number],
  constant: number,
): Rows => [
  [red, 0, 0, constant],
  [0, green, 0, constant],
  [0, 0, blue, constant],
];

const even = (factor: number, constant: number): Rows =>
  diagonal([factor, factor, factor], constant);

/** Both steps in one. */
function after(first: Rows, second: Rows): Rows {
  return second.map((row) =>
    [0, 1, 2, 3].map(
      (column) =>
        row[0] * first[0][column] +
        row[1] * first[1][column] +
        row[2] * first[2][column] +
        (column === 3 ? row[3] : 0),
    ),
  ) as unknown as Rows;
}
