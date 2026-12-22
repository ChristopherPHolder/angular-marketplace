const SOURCE = 'demo:';

/** Asked with `12` or `demo:12`, it is the same thing. */
const ownId = (id: string) => (id.startsWith(SOURCE) ? id : SOURCE + id);

/** Everything of one kind in one market. It stays as long as the server runs. */
export class DemoTable<T extends { readonly id: string }> {
  private readonly items: Map<string, T>;
  private last: number;

  constructor(items: readonly T[]) {
    this.items = new Map(items.map((item) => [item.id, item]));
    this.last = items.length;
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
    return item;
  }

  delete(id: string): boolean {
    return this.items.delete(ownId(id));
  }
}
