/** What was picked, such as `{ size: 'M', color: 'red' }`. */
export type Picked = Readonly<Record<string, string>>;

/** One thing that can be bought, such as the red shirt in M. */
export interface Variant {
  readonly id: string;
  readonly options: Picked;
  readonly isAvailable: boolean;
  /** The first of its pictures among those of the listing, from 0. */
  readonly image?: number;
}

export interface OptionValue {
  readonly value: string;
  readonly isPicked: boolean;
  /**
   * `available` with everything else that is picked, `sold-out` when that exists
   * but is gone, `other` when picking it changes something else.
   */
  readonly state: 'available' | 'sold-out' | 'other';
}

/** The one variant that is picked, once every option is. */
export function variantOf<V extends Variant>(
  variants: readonly V[],
  picked: Picked,
): V | undefined {
  return variants.find(({ options }) =>
    Object.entries(options).every(([name, value]) => picked[name] === value),
  );
}

/**
 * Picks a value and keeps the rest where that exists. There may be no red shirt
 * in XL: somebody who picks red then gets the closest one, not a dead end.
 */
export function pick(
  variants: readonly Variant[],
  picked: Picked,
  name: string,
  value: string,
): Picked {
  const wanted = { ...picked, [name]: value };
  if (variants.some((variant) => fits(variant, wanted))) return wanted;

  const closest = variants
    .filter(({ options }) => options[name] === value)
    .map((variant) => ({
      variant,
      kept: Object.entries(picked).filter(
        ([other, chosen]) => variant.options[other] === chosen,
      ).length,
    }))
    .sort(
      (one, other) =>
        other.kept - one.kept ||
        Number(other.variant.isAvailable) - Number(one.variant.isAvailable),
    )[0]?.variant;
  if (!closest) return picked;
  // Only what was picked before, so nothing gets picked behind somebody's back.
  return Object.fromEntries(
    Object.keys(wanted).map((option) => [option, closest.options[option]]),
  );
}

/** The values of one option, in the order the seller gave them. */
export function valuesOf(
  variants: readonly Variant[],
  picked: Picked,
  name: string,
): OptionValue[] {
  const values = new Set(
    variants.flatMap(({ options }) => options[name] ?? []),
  );
  return Array.from(values, (value) => {
    const matching = variants.filter((variant) =>
      fits(variant, { ...picked, [name]: value }),
    );
    return {
      value,
      isPicked: picked[name] === value,
      state: matching.some(({ isAvailable }) => isAvailable)
        ? 'available'
        : matching.length
          ? 'sold-out'
          : 'other',
    };
  });
}

function fits({ options }: Variant, picked: Picked): boolean {
  return Object.entries(picked).every(
    ([name, value]) => options[name] === value,
  );
}
