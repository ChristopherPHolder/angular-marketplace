import { RangeFilter } from '@marketplace/core/catalog/util';

/** Sources send whatever they like, so nothing in it is certain. */
export function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

export function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

export function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}

/** Sources write sizes of zero when they don't know them. */
export function aboveZero(value: unknown): number | undefined {
  const size = finite(value);
  return size !== undefined && size > 0 ? size : undefined;
}

/** On this site or on another one, but nothing that runs, such as `javascript:`. */
export function readUrl(value: unknown): string | undefined {
  const url = textIn(value);
  return url && /^(https?:\/\/|blob:|\/(?!\/))/i.test(url) ? url : undefined;
}

/** Filters come from an address, where anybody can write anything. */
export function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}

/** `true` where the filter only asks whether there is anything. */
export function readChosenOrFlag(value: unknown): readonly string[] | true {
  return value === true || readChosen(value);
}

export function readRange(value: unknown): RangeFilter {
  const { min, max } = partsOf(value);
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
