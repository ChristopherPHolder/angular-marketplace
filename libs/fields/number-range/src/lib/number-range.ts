/** Without an end it is for everything from there on, and without a start up to there. */
export interface NumberRange {
  readonly from?: number;
  readonly to?: number;
}

/** Also takes what is printed on boxes: "3+" and "3-12". */
export function readNumberRange(value: unknown): NumberRange | undefined {
  const { from, to } = partsOf(
    typeof value === 'number'
      ? { from: value }
      : typeof value === 'string'
        ? readBox(value)
        : value,
  );
  const least = finite(from);
  const most = finite(to);
  if (least === undefined && most === undefined) return undefined;
  if ((least ?? -Infinity) > (most ?? Infinity)) return undefined;
  return {
    ...(least === undefined ? {} : { from: least }),
    ...(most === undefined ? {} : { to: most }),
  };
}

function readBox(text: string): NumberRange {
  const [, from, to] =
    /^\s*(\d+(?:\.\d+)?)\s*(?:\+|[-–]\s*(\d+(?:\.\d+)?))\s*$/.exec(text) ?? [];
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
