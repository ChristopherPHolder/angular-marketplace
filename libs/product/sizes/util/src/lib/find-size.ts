import { SizeChart, SizeRow } from './size-chart';

/** What somebody measured, in centimeters, by the name of the column. */
export type Measures = Readonly<Record<string, number>>;

/** How they like it. */
export type Wish = 'close' | 'normal' | 'loose';

/** How one measure sits in the size that was found. */
export interface Sits {
  readonly measure: string;
  readonly how: 'tight' | 'right' | 'loose';
}

export type Found =
  | {
      readonly is: 'found';
      readonly row: SizeRow;
      readonly sits: readonly Sits[];
      /** The other one worth trying, when somebody is close to it. */
      readonly next?: SizeRow;
    }
  /** Even the largest one is too small, or the other way around. */
  | { readonly is: 'too-large' | 'too-small'; readonly measure: string };

/**
 * The smallest size that is nowhere too tight. Between two of them, how
 * somebody likes it decides. Nothing when they measured nothing that counts.
 */
export function findSize(
  { rows, measures }: SizeChart,
  mine: Measures,
  wish: Wish = 'normal',
): Found | undefined {
  const known = measures.flatMap(({ name }) => {
    const value = mine[name];
    const spans = rows.flatMap((row, at) => {
      const span = row.spans[name];
      return span ? [{ at, span }] : [];
    });
    return value > 0 && spans.length ? [{ name, value, spans }] : [];
  });
  if (!known.length) return undefined;

  const places = known.map(({ name, value, spans }) => {
    const first = spans[0].span;
    const last = spans[spans.length - 1].span;
    if (value > last.to) return { name, off: 'too-large' as const };
    if (value < first.from) return { name, off: 'too-small' as const };
    const place = spans.find(({ span }) => value <= span.to) ?? spans[0];
    const { from, to } = place.span;
    return {
      name,
      at: place.at,
      // Where in this size they are: 0 is just out of the one before.
      share: to > from ? Math.max(0, (value - from) / (to - from)) : 1,
    };
  });
  const large = places.find(({ off }) => off === 'too-large');
  if (large) return { is: 'too-large', measure: large.name };
  const inside = places.flatMap((place) => (place.off ? [] : [place]));
  // A narrow waist in a size for a wide chest is only loose there.
  if (!inside.length) return { is: 'too-small', measure: places[0].name };

  const widest = inside.reduce((one, other) =>
    other.at > one.at || (other.at === one.at && other.share > one.share)
      ? other
      : one,
  );
  const step = widest.share > 0.7 ? 1 : widest.share < 0.3 ? -1 : 0;
  const wished = step === 1 ? 'loose' : step === -1 ? 'close' : undefined;
  const other = step ? rows[widest.at + step] : undefined;
  const takesOther = other !== undefined && wish === wished;
  const at = takesOther ? widest.at + step : widest.at;
  return {
    is: 'found',
    row: rows[at],
    ...(other && { next: takesOther ? rows[widest.at] : other }),
    sits: places.map((place) => ({
      measure: place.name,
      how:
        place.off || place.at < at
          ? ('loose' as const)
          : place.at > at
            ? ('tight' as const)
            : ('right' as const),
    })),
  };
}

/** The size a number of steps away, as far as there are any. */
export function sizeAfter(
  { rows }: SizeChart,
  name: string,
  steps: number,
): SizeRow | undefined {
  const at = rows.findIndex((row) => row.name === name);
  return at < 0 ? undefined : rows[at + steps];
}
