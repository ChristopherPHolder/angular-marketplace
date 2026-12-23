/**
 * Changes for the backend, where `null` stands for a field somebody emptied.
 * JSON leaves out what is `undefined`, so the old value would stay.
 */
export function withEmptied(changes: object): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(changes).map(([name, value]) => [name, value ?? null]),
  );
}
