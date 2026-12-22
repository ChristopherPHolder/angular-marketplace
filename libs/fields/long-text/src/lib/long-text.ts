/** Keeps the lines, but not more than one empty one between paragraphs. */
export function readLongText(value: unknown): string | undefined {
  return textIn(value)
    ?.replace(/\r\n?/g, '\n')
    .replace(/\n\s*\n\s*/g, '\n\n');
}

export function paragraphsOf(text: string): readonly string[] {
  return text.split('\n\n');
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
