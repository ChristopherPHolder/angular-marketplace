/**
 * Replaces `Math.random`, but gives the same numbers for the same seed, so a
 * test that fails once fails every time.
 */
export function seededRandom(seed = 1): () => number {
  let state = seed;
  // Mulberry32: tiny, and good enough for test data.
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** One of the items, chosen by a seeded random number. */
export function pickFrom<Item>(
  items: readonly Item[],
  random: () => number,
): Item {
  return items[Math.floor(random() * items.length)];
}
