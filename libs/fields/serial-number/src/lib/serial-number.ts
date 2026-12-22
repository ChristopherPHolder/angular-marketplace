/** In capitals and without the spaces people add to read it: `ab 12-34` is `AB12-34`. */
export function readSerialNumber(value: unknown): string | undefined {
  const written = typeof value === 'number' ? String(value) : textIn(value);
  const number = written?.replace(/\s/g, '').toUpperCase();
  return number && /^[A-Z\d][A-Z\d./-]*$/.test(number) ? number : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
