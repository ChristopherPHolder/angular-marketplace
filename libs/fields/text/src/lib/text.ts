/**
 * What kind of text a market asks for: `line` is a few words, `long` has paragraphs, and
 * `code` is a number people could copy for a fake, so everybody sees only the end of it.
 */
export const TEXT_FORMATS = ['line', 'long', 'code'] as const;
export type TextFormat = (typeof TEXT_FORMATS)[number];

/** @param settings what the market wrote down for the attribute */
export function formatOf(settings: unknown): TextFormat {
  const { format } = partsOf(settings);
  return TEXT_FORMATS.find((one) => one === format) ?? 'line';
}

/** However it was typed. A model can be called 500, so numbers count. */
export function readText(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}

export function readAs(
  value: string | undefined,
  format: TextFormat,
): string | undefined {
  const text = textIn(value);
  if (format === 'line') return text?.replace(/\s+/g, ' ');
  if (format === 'long') {
    // Keeps the lines, but not more than one empty one between paragraphs.
    return text?.replace(/\r\n?/g, '\n').replace(/\n\s*\n\s*/g, '\n\n');
  }
  // In capitals and without the spaces people add to read it: `ab 12-34` is `AB12-34`.
  const code = text?.replace(/\s/g, '').toUpperCase();
  return code && /^[A-Z\d][A-Z\d./-]*$/.test(code) ? code : undefined;
}

export function paragraphsOf(text: string): readonly string[] {
  return text.split('\n\n');
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
