import { Effect } from 'effect';
import { ListRequest } from '@marketplace/core/api/util';
import { ItemSource } from '@marketplace/server/open-market';
import {
  Body,
  Item,
  NotFound,
  SourceUnavailable,
} from '@marketplace/server/http';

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

  list({ filters = {}, page = 1, pageSize = 24 }: ListRequest = {}) {
    return this.whenUp(() => {
      const found = [...this.items.values()].filter((item) =>
        Object.entries(filters).every(([name, value]) => item[name] === value),
      );
      const start = (page - 1) * pageSize;
      const items = found.slice(start, start + pageSize);
      return Effect.succeed({ items, total: found.length, page, pageSize });
    });
  }

  find(ids: readonly string[]) {
    return this.whenUp(() =>
      Effect.succeed(
        ids.flatMap((id) => this.items.get(`${this.name}:${id}`) ?? []),
      ),
    );
  }

  create(draft: Body) {
    return this.whenUp(() =>
      this.keep({ ...draft, id: `${this.name}:new-${this.items.size + 1}` }),
    );
  }

  change(id: string, changes: Body) {
    return Effect.flatMap(this.get(id), (before) =>
      this.keep({ ...before, ...changes }),
    );
  }

  remove(id: string) {
    return Effect.map(this.get(id), (item) => void this.items.delete(item.id));
  }

  private keep(item: Item) {
    this.items.set(item.id, item);
    return Effect.succeed(item);
  }

  private get(id: string) {
    return this.whenUp((): Effect.Effect<Item, NotFound> => {
      const item = this.items.get(`${this.name}:${id}`);
      return item ? Effect.succeed(item) : new NotFound();
    });
  }

  private whenUp<A, E>(answer: () => Effect.Effect<A, E>) {
    return Effect.suspend(
      (): Effect.Effect<A, E | SourceUnavailable> =>
        this.isDown
          ? new SourceUnavailable({ message: 'No connection' })
          : answer(),
    );
  }
}
