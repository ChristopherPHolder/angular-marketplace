/** Some sources send numbers as text. */
export function readNumber(value: unknown): number | undefined {
  const isWritten =
    typeof value === 'string' && /^-?\d+(\.\d+)?$/.test(value.trim());
  const number = isWritten ? Number(value) : value;
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : undefined;
}
