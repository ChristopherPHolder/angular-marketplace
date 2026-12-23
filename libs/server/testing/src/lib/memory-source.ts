import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { Item } from '../data/entity-access';
import { ItemSource } from '../data/market-data';
import { Body } from '@marketplace/server/http';

/** A system that keeps what a test gives it, and knows only its own ids. */
export class MemorySource implements ItemSource {
  private readonly items: Map<string, Item>;
  /** Doesn't answer anymore, like a system that is down. */
  isDown = false;

  constructor(
    private readonly name: string,
    items: readonly Item[] = [],
  ) {
    this.items = new Map(items.map((one) => [one.id, one]));
  }

  async list({ filters = {}, page = 1, pageSize = 24 }: ListRequest = {}) {
    this.check();
    const found = [...this.items.values()].filter((item) =>
      Object.entries(filters).every(([name, value]) => item[name] === value),
    );
    const start = (page - 1) * pageSize;
    return {
      items: found.slice(start, start + pageSize),
      total: found.length,
      page,
      pageSize,
    } satisfies Page<Item>;
  }

  async find(ids: readonly string[]): Promise<readonly Item[]> {
    this.check();
    return ids.flatMap((id) => this.items.get(`${this.name}:${id}`) ?? []);
  }

  async create(draft: Body): Promise<Item> {
    this.check();
    const item = { ...draft, id: `${this.name}:new-${this.items.size + 1}` };
    this.items.set(item.id, item);
    return item;
  }

  async change(id: string, changes: Body): Promise<Item> {
    const item = { ...this.get(id), ...changes };
    this.items.set(item.id, item);
    return item;
  }

  async remove(id: string): Promise<void> {
    this.items.delete(this.get(id).id);
  }

  private get(id: string): Item {
    this.check();
    const item = this.items.get(`${this.name}:${id}`);
    if (!item) throw new ApiError(404, "This doesn't exist");
    return item;
  }

  private check(): void {
    if (this.isDown) throw new Error('No connection');
  }
}
