const FIRST = 1000;
const LONGEST = 60_000;

/**
 * How long to wait before trying again, in milliseconds. Longer after every
 * failure, and never the same for everyone: after an outage, all browsers
 * coming back at once would cause the next one.
 *
 * @param failures how often it failed in a row, from 1
 */
export function reconnectDelay(
  failures: number,
  random: () => number = Math.random,
): number {
  const longest = Math.min(FIRST * 2 ** (failures - 1), LONGEST);
  return longest / 2 + (longest / 2) * random();
}
