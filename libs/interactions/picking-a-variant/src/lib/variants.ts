import { OptionValue, Picked, Variant } from './picking-a-variant';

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

  const kept = ({ options }: Variant) =>
    Object.keys(picked).filter((other) => options[other] === picked[other])
      .length;
  const [closest] = variants
    .filter(({ options }) => options[name] === value)
    .sort(
      (one, other) =>
        kept(other) - kept(one) ||
        Number(other.isAvailable) - Number(one.isAvailable),
    );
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
    const isAvailable = matching.some((variant) => variant.isAvailable);
    return {
      value,
      isPicked: picked[name] === value,
      state: isAvailable ? 'available' : matching.length ? 'sold-out' : 'other',
    };
  });
}

function fits({ options }: Variant, picked: Picked): boolean {
  return Object.entries(picked).every(
    ([name, value]) => options[name] === value,
  );
}
