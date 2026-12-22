/** Numbers that look random and are the same for the same start, so a demo never changes by itself. */
export class Chance {
  private state: number;

  /** @param start such as `cars/listing` */
  constructor(start: string) {
    let hash = 0x811c9dc5;
    for (const letter of start) {
      hash = Math.imul(hash ^ letter.charCodeAt(0), 0x01000193);
    }
    this.state = hash;
  }

  /** From 0 up to, but not including, 1. */
  next(): number {
    this.state = (this.state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  }

  /** Whether something that happens this often happens now: `0.2` is one in five. */
  happens(often: number): boolean {
    return this.next() < often;
  }

  /** A whole number. Both ends are possible. */
  between(low: number, high: number): number {
    return low + Math.floor(this.next() * (high - low + 1));
  }

  /** Like prices: most are near the lower end. */
  mostlyLow(low: number, high: number): number {
    return low + (high - low) * this.next() ** 2.2;
  }

  pick<T>(all: readonly T[]): T {
    return all[Math.floor(this.next() * all.length)];
  }

  /** Different ones, in the order they were in. */
  some<T>(all: readonly T[], count: number): readonly T[] {
    const left = all.map((_, index) => index);
    const chosen = Array.from({ length: Math.min(count, all.length) }, () =>
      left.splice(Math.floor(this.next() * left.length), 1),
    );
    return chosen
      .flat()
      .sort((a, b) => a - b)
      .map((index) => all[index]);
  }

  /** `{ live: 8, draft: 1 }` is `live` eight times out of nine. */
  weighted<Name extends string>(weights: Readonly<Record<Name, number>>): Name {
    const all = Object.entries(weights) as [Name, number][];
    let left = this.next() * all.reduce((sum, [, weight]) => sum + weight, 0);
    return (all.find(([, weight]) => (left -= weight) < 0) ?? all[0])[0];
  }
}
