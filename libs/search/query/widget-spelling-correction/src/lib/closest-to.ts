/** Share of the letters that may be wrong. */
const TOLERANCE = 0.4;

/** The one that takes the fewest changes, or none when all of them mean something else. */
export function closestTo(
  text: string,
  words: readonly string[],
): string | undefined {
  const typed = text.trim().toLowerCase();
  const [closest] = words
    .map((word) => ({
      word,
      changes: changesBetween(typed, word.toLowerCase()),
    }))
    .filter(
      ({ word, changes }) => changes > 0 && changes <= word.length * TOLERANCE,
    )
    .sort((one, other) => one.changes - other.changes);
  return closest?.word;
}

/** How many letters to add, remove or replace. */
function changesBetween(one: string, other: string): number {
  let before = Array.from({ length: other.length + 1 }, (_, index) => index);
  for (let row = 1; row <= one.length; row++) {
    const now = [row];
    for (let column = 1; column <= other.length; column++) {
      const isSame = one[row - 1] === other[column - 1];
      now.push(
        Math.min(
          before[column] + 1,
          now[column - 1] + 1,
          before[column - 1] + (isSame ? 0 : 1),
        ),
      );
    }
    before = now;
  }
  return before[other.length];
}
