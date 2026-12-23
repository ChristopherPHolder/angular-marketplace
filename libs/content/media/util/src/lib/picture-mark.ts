/** A part of the picture. All of it in shares from 0 to 1, whatever its size. */
export interface Part {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export const MARK_KINDS = [
  'arrow',
  'box',
  'circle',
  'text',
  'number',
  'hide',
] as const;
export type MarkKind = (typeof MARK_KINDS)[number];

/** Something drawn on a picture, such as an arrow that points at a scratch. */
export interface PictureMark extends Part {
  readonly id: string;
  readonly kind: MarkKind;
  /** Any CSS color. */
  readonly color: string;
  /** Of a text, or the number in a circle. */
  readonly text?: string;
  /** The corner of its part where an arrow points to. */
  readonly tip?: { readonly x: 0 | 1; readonly y: 0 | 1 };
}

/** What stands out on most pictures. A market can bring its own. */
export const MARK_COLORS: readonly string[] = [
  '#e11d48',
  '#f59e0b',
  '#16a34a',
  '#2563eb',
  '#111827',
  '#ffffff',
];

const SIZES: Readonly<Record<MarkKind, readonly [number, number]>> = {
  arrow: [0.2, 0.2],
  box: [0.3, 0.2],
  circle: [0.2, 0.2],
  text: [0.4, 0.1],
  number: [0.08, 0.08],
  hide: [0.25, 0.12],
};

/**
 * A new one in the middle of what is in view, or beside the last one, so that
 * two of them never look like one.
 */
export function newMark(
  kind: MarkKind,
  color: string,
  marks: readonly PictureMark[],
  { view, ratio }: { readonly view: Part; readonly ratio: number },
): PictureMark {
  const [share, tall] = SIZES[kind];
  const width = share * view.width;
  // A circle is round and a number too, whatever the shape of the picture.
  const isRound = kind === 'circle' || kind === 'number' || kind === 'arrow';
  const height = isRound ? Math.min(width * ratio, 1) : tall * view.height;
  const aside = (marks.length % 5) * 0.04;
  return {
    id: String(1 + Math.max(0, ...marks.map(({ id }) => Number(id) || 0))),
    kind,
    color,
    x: within(view.x + (view.width - width) / 2 + aside, 1 - width),
    y: within(view.y + (view.height - height) / 2 + aside, 1 - height),
    width,
    height,
    ...(kind === 'arrow' && { tip: { x: 1, y: 0 } as const }),
    ...(kind === 'number' && { text: String(nextNumber(marks)) }),
  };
}

const nextNumber = (marks: readonly PictureMark[]) =>
  1 +
  Math.max(
    0,
    ...marks.flatMap(({ kind, text }) =>
      kind === 'number' ? Number(text) || 0 : [],
    ),
  );

/** After a quarter of a turn to the right. */
export const turnPart = <T extends Part>(part: T): T => ({
  ...part,
  x: tidy(1 - part.y - part.height),
  y: part.x,
  width: part.height,
  height: part.width,
});

export const mirrorPart = <T extends Part>(part: T): T => ({
  ...part,
  x: tidy(1 - part.x - part.width),
});

export const turnMark = (mark: PictureMark): PictureMark => ({
  ...turnPart(mark),
  ...(mark.tip && {
    tip: { x: mark.tip.y ? 0 : 1, y: mark.tip.x },
  }),
});

export const mirrorMark = (mark: PictureMark): PictureMark => ({
  ...mirrorPart(mark),
  ...(mark.tip && { tip: { ...mark.tip, x: mark.tip.x ? 0 : 1 } }),
});

const within = (at: number, end: number) =>
  tidy(Math.min(end, Math.max(0, at)));
/** 1 - 0.7 isn't 0.3 to a computer. */
const tidy = (number: number) => Number(number.toFixed(9));
