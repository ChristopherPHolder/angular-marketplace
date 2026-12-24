/**
 * Like `Object.groupBy`, but keys keep their type and their order: that one
 * turns `2` into `'2'` and puts numbers first.
 */
export function groupBy<Item, Key>(
  items: Iterable<Item>,
  keyOf: (item: Item) => Key,
): Map<Key, Item[]> {
  const groups = new Map<Key, Item[]>();
  for (const item of items) {
    const key = keyOf(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return groups;
}

/** To look things up by id. The last one wins when two have the same key. */
export function indexBy<Item, Key>(
  items: Iterable<Item>,
  keyOf: (item: Item) => Key,
): Map<Key, Item> {
  return new Map(Array.from(items, (item) => [keyOf(item), item]));
}

/** Keeps the first of everything that has the same key. */
export function uniqueBy<Item>(
  items: Iterable<Item>,
  keyOf: (item: Item) => unknown,
): Item[] {
  const seen = new Set<unknown>();
  return Array.from(items).filter((item) => {
    const key = keyOf(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Pieces of at most `size`, such as for sending 100 ids at a time. */
export function chunk<Item>(items: readonly Item[], size: number): Item[][] {
  if (!(size >= 1)) throw new Error(`Can't make pieces of ${size}`);
  const pieces: Item[][] = [];
  for (let start = 0; start < items.length; start += size) {
    pieces.push(items.slice(start, start + size));
  }
  return pieces;
}

/** For lists that people sort by hand. Positions outside the list mean its ends. */
export function moveItem<Item>(
  items: readonly Item[],
  from: number,
  to: number,
): Item[] {
  if (!(from in items)) return [...items];
  const rest = items.toSpliced(from, 1);
  return rest.toSpliced(Math.min(Math.max(to, 0), rest.length), 0, items[from]);
}

/** Adds what is missing and removes what is there, such as a checked filter. */
export function toggleItem<Item>(items: readonly Item[], item: Item): Item[] {
  return items.includes(item)
    ? items.filter((other) => other !== item)
    : [...items, item];
}

/**
 * For `toSorted()`: compares by the first value, then by the next when equal.
 * What has no value comes last. Put a minus before a number to turn it around.
 */
export function compareBy<Item>(
  ...valuesOf: ((item: Item) => string | number | undefined)[]
): (one: Item, other: Item) => number {
  return (one, other) => {
    for (const valueOf of valuesOf) {
      const order = compare(valueOf(one), valueOf(other));
      if (order) return order;
    }
    return 0;
  };
}

function compare(
  one: string | number | undefined,
  other: string | number | undefined,
): number {
  if (one === other) return 0;
  if (one === undefined) return 1;
  if (other === undefined) return -1;
  if (typeof one === 'number' && typeof other === 'number') return one - other;
  // Numbers inside texts count too: "Size 9" comes before "Size 10".
  return String(one).localeCompare(String(other), undefined, { numeric: true });
}

/** In an order that looks like chance, and is the same one for the same seed. */
export function shuffle<Item>(items: readonly Item[], seed: number): Item[] {
  const shuffled = [...items];
  let state = seed | 0;
  for (let last = shuffled.length - 1; last > 0; last--) {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    const other = ((mixed ^ (mixed >>> 14)) >>> 0) % (last + 1);
    [shuffled[last], shuffled[other]] = [shuffled[other], shuffled[last]];
  }
  return shuffled;
}
