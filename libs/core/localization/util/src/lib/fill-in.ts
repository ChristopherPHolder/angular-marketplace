export type TextValues = Readonly<Record<string, string | number>>;

/** Puts values into a text: `fillIn('{count} left', { count: 3 })`. */
export function fillIn(text: string, values: TextValues = {}): string {
  return text.replace(/\{([\w-]+)\}/g, (placeholder, name: string) =>
    String(values[name] ?? placeholder),
  );
}
