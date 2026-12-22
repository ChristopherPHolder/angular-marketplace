/** Every word once. One word alone is a list of one. */
export function readMultipleChoice(
  value: unknown,
): readonly string[] | undefined {
  const words = (Array.isArray(value) ? value : [value]).flatMap(
    (one) => textIn(one) ?? [],
  );
  return words.length ? [...new Set(words)] : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
