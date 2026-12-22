/** One line, however it was typed. A model can be called 500, so numbers count. */
export function readText(value: unknown): string | undefined {
  const text = typeof value === 'number' ? String(value) : textIn(value);
  return text?.replace(/\s+/g, ' ');
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
