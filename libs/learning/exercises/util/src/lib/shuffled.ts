/**
 * The same things in another order, and always the same one for the same `seed`:
 * the server and the browser have to agree. Never as they came, where there is
 * another way.
 */
export function shuffled(
  items: readonly string[],
  seed: string,
): readonly string[] {
  let state = 2166136261;
  for (const letter of seed) {
    state = Math.imul(state ^ (letter.codePointAt(0) ?? 0), 16777619);
  }
  const next = () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507);
    state = Math.imul(state ^ (state >>> 13), 3266489909) ^ (state >>> 16);
    return (state >>> 0) / 2 ** 32;
  };
  const mixed = [...items];
  for (let at = mixed.length - 1; at > 0; at--) {
    const other = Math.floor(next() * (at + 1));
    [mixed[at], mixed[other]] = [mixed[other], mixed[at]];
  }
  const isAsBefore = mixed.every((item, at) => item === items[at]);
  return isAsBefore ? [...mixed.slice(1), ...mixed.slice(0, 1)] : mixed;
}
