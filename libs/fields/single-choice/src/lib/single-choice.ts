export function readSingleChoice(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
