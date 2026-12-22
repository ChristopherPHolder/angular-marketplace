import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import {
  Item,
  ItemDraft,
  canItemBecome,
  selectItems,
} from '@marketplace/entities/item/model';
import { itemMother } from './item.mother';

/**
 * Keeps items in memory and really lists, finds and changes them.
 * Tell it what there is with `setItems()`.
 */
@Service({ autoProvided: false })
export class ItemRepositoryFake
  implements Pick<ItemRepository, keyof ItemRepository>
{
  private items: readonly Item[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setItems(items: readonly Item[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getItems(): readonly Item[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Item>> {
    this.check();
    return selectItems(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Item[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Item> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no item ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ItemDraft): Promise<Item> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = itemMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ItemDraft>): Promise<Item> {
    const before = await this.get(id);
    if (changes.status && !canItemBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideItemRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ItemRepositoryFake,
    { provide: ItemRepository, useExisting: ItemRepositoryFake },
  ]);
}
