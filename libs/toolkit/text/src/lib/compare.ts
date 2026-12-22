export type ChangeKind = 'same' | 'added' | 'removed';

/** A piece that is in both, or only in one of them. */
export interface Piece<T = string> {
  readonly kind: ChangeKind;
  readonly value: T;
}

/** A line before and after. Without one of them it is new, or gone. */
export interface LinePair {
  readonly kind: ChangeKind | 'changed';
  readonly before?: string;
  readonly after?: string;
  /** What changed within the line. */
  readonly words: readonly Piece[];
}

/** Beyond this, comparing everything with everything takes too long. */
const MOST = 4_000_000;
/** Lines that share less than this are two lines, not one that changed. */
const ALIKE = 0.4;

/**
 * What to take away and what to add to get from one list to the other, in
 * order. Finds the longest part they share.
 */
export function compareLists<T>(
  before: readonly T[],
  after: readonly T[],
  keyOf: (item: T) => unknown = (item) => item,
): readonly Piece<T>[] {
  const [one, other] = [before.map(keyOf), after.map(keyOf)];
  const shortest = Math.min(one.length, other.length);
  let start = 0;
  while (start < shortest && one[start] === other[start]) start++;
  let end = 0;
  while (
    end < shortest - start &&
    one[one.length - 1 - end] === other[other.length - 1 - end]
  ) {
    end++;
  }
  const oldEnd = before.length - end;
  const newEnd = after.length - end;
  const piece = (kind: ChangeKind) => (value: T) => ({ kind, value });
  const removed = piece('removed');
  const added = piece('added');

  const middle: Piece<T>[] = [];
  const [height, width] = [oldEnd - start, newEnd - start];
  if (height * width > MOST) {
    middle.push(...before.slice(start, oldEnd).map(removed));
    middle.push(...after.slice(start, newEnd).map(added));
  } else {
    // How much they still share from here on, for every pair of places.
    const shared = Array.from(
      { length: height + 1 },
      () => new Uint32Array(width + 1),
    );
    for (let y = height - 1; y >= 0; y--) {
      for (let x = width - 1; x >= 0; x--) {
        shared[y][x] =
          one[start + y] === other[start + x]
            ? shared[y + 1][x + 1] + 1
            : Math.max(shared[y + 1][x], shared[y][x + 1]);
      }
    }
    let [y, x] = [0, 0];
    while (y < height || x < width) {
      if (y < height && x < width && one[start + y] === other[start + x]) {
        middle.push({ kind: 'same', value: after[start + x] });
        y++;
        x++;
      } else if (
        x === width ||
        (y < height && shared[y + 1][x] >= shared[y][x + 1])
      ) {
        middle.push(removed(before[start + y++]));
      } else {
        middle.push(added(after[start + x++]));
      }
    }
  }
  return [
    ...after.slice(0, start).map(piece('same')),
    ...middle,
    ...after.slice(newEnd).map(piece('same')),
  ];
}

/** Word by word. Neighbors of the same kind are one piece. */
export function compareWords(before: string, after: string): readonly Piece[] {
  const joined: { kind: ChangeKind; value: string }[] = [];
  for (const { kind, value } of compareLists(wordsOf(before), wordsOf(after))) {
    const last = joined.at(-1);
    if (last?.kind === kind) last.value += value;
    else joined.push({ kind, value });
  }
  return joined;
}

/**
 * Line by line. A line that was changed stays one pair, with its words
 * compared, so people don't have to look for the one letter.
 */
export function compareLines(
  before: string,
  after: string,
): readonly LinePair[] {
  const pieces = compareLists(linesOf(before), linesOf(after));
  const pairs: LinePair[] = [];
  let removed: string[] = [];
  let added: string[] = [];
  const flush = () => {
    pairs.push(...pairUp(removed, added));
    removed = [];
    added = [];
  };
  for (const { kind, value } of pieces) {
    if (kind === 'removed') removed.push(value);
    else if (kind === 'added') added.push(value);
    else {
      flush();
      pairs.push({
        kind,
        before: value,
        after: value,
        words: value ? [{ kind, value }] : [],
      });
    }
  }
  flush();
  return pairs;
}

/** From 0, nothing in common, to 1. */
export function likeness(before: string, after: string): number {
  if (before === after) return 1;
  const length = Math.max(before.length, after.length);
  const same = compareWords(before, after)
    .filter(({ kind, value }) => kind === 'same' && value.trim())
    .reduce((sum, { value }) => sum + value.length, 0);
  return same / length;
}

/** Each line that went meets the next one like it that came. */
function pairUp(
  removed: readonly string[],
  added: readonly string[],
): readonly LinePair[] {
  const pairs: LinePair[] = [];
  let next = 0;
  for (const before of removed) {
    const found = added.findIndex(
      (after, index) => index >= next && likeness(before, after) >= ALIKE,
    );
    if (found < 0) {
      pairs.push({
        kind: 'removed',
        before,
        words: [{ kind: 'removed', value: before }],
      });
      continue;
    }
    pairs.push(...added.slice(next, found).map(newLine));
    pairs.push({
      kind: 'changed',
      before,
      after: added[found],
      words: compareWords(before, added[found]),
    });
    next = found + 1;
  }
  return [...pairs, ...added.slice(next).map(newLine)];
}

const newLine = (after: string): LinePair => ({
  kind: 'added',
  after,
  words: [{ kind: 'added', value: after }],
});

const linesOf = (text: string) => (text ? text.split(/\r?\n/) : []);
/** Words, the spaces between them, and every other character on its own. */
const wordsOf = (text: string) =>
  text.match(/[\p{L}\p{N}]+|\s+|[^\p{L}\p{N}\s]/gu) ?? [];
