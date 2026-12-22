/** In years. Without an end it is for everybody from that age on. */
export interface AgeRange {
  readonly from?: number;
  readonly to?: number;
}

/** Also takes what is printed on boxes: "3+" and "3-12". */
export function readAgeRange(value: unknown): AgeRange | undefined {
  const { from, to } = partsOf(
    typeof value === 'number'
      ? { from: value }
      : typeof value === 'string'
        ? readBox(value)
        : value,
  );
  const youngest = readAge(from);
  const oldest = readAge(to);
  if (youngest === undefined && oldest === undefined) return undefined;
  if ((youngest ?? 0) > (oldest ?? Infinity)) return undefined;
  return {
    ...(youngest === undefined ? {} : { from: youngest }),
    ...(oldest === undefined ? {} : { to: oldest }),
  };
}

function readAge(value: unknown): number | undefined {
  const age = finite(value);
  return age !== undefined && age >= 0 && age <= 120 ? age : undefined;
}

function readBox(text: string): AgeRange {
  const [, from, to] = /^\s*(\d+)\s*(?:\+|[-–]\s*(\d+))\s*$/.exec(text) ?? [];
  return {
    from: from ? Number(from) : undefined,
    to: to ? Number(to) : undefined,
  };
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
