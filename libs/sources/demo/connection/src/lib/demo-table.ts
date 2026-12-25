import type { Records } from '@marketplace/toolkit/storage';
import type { SeedRecord } from './seeds';

const SOURCE = 'demo:';

/** Asked with `12` or `demo:12`, it is the same thing. */
const numberOf = (id: string) => Number(id.slice(SOURCE.length)) || 0;
const ownId = (id: string) => (id.startsWith(SOURCE) ? id : SOURCE + id);

/**
 * Everything of one kind in one market. What people change is also written to
 * `saved`, with `null` for what they removed, and applied on top of the first
 * day the next time.
 */
export class DemoTable<T extends { readonly id: string }> {
  private readonly items: Map<string, T>;
  private last: number;
  /** Still as the market brought them, without names and sums. */
  private readonly raw = new Set<string>();

  constructor(
    items: readonly T[],
    private readonly saved?: Records<T | null>,
  ) {
    this.items = new Map(items.map((item) => [item.id, item]));
    // Records of a market of its own have numbers of their own.
    this.last = Math.max(items.length, ...items.map(({ id }) => numberOf(id)));
    for (const [id, item] of saved?.entries() ?? []) {
      if (item) this.items.set(id, item);
      else this.items.delete(id);
      // An id isn't given out again, not even after it was removed.
      this.last = Math.max(this.last, numberOf(id));
    }
  }

  /** Filled with what a market brought. Its source has to `settle` them. */
  static ofSeeds<T extends SeedRecord>(
    seeds: readonly SeedRecord[],
    saved?: Records<T | null>,
  ): DemoTable<T> {
    const table = new DemoTable(seeds as readonly T[], saved);
    for (const { id } of seeds) {
      if (saved?.get(id) === undefined) table.raw.add(id);
    }
    return table;
  }

  /** Completes what a market brought, once. The rest is complete already. */
  settle<Raw extends SeedRecord>(complete: (item: Raw) => T): void {
    for (const id of this.raw) {
      const item = this.items.get(id) as unknown as Raw;
      this.items.set(id, complete(item));
    }
    this.raw.clear();
  }

  all(): readonly T[] {
    return [...this.items.values()];
  }

  get(id: string): T | undefined {
    return this.items.get(ownId(id));
  }

  nextId(): string {
    return `${SOURCE}${++this.last}`;
  }

  put(item: T): T {
    this.items.set(item.id, item);
    this.saved?.set(item.id, item);
    return item;
  }

  delete(id: string): boolean {
    const isGone = this.items.delete(ownId(id));
    if (isGone) this.saved?.set(ownId(id), null);
    return isGone;
  }
}
