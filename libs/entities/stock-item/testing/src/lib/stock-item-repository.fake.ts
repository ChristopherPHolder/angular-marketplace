import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { StockItemRepository } from '@marketplace/entities/stock-item/data-access';
import {
  StockItem,
  StockItemDraft,
  canStockItemBecome,
  selectStockItems,
} from '@marketplace/entities/stock-item/model';
import { stockItemMother } from './stock-item.mother';

/**
 * Keeps stock in memory and really lists, finds and changes them.
 * Tell it what there is with `setStockItems()`.
 */
@Service({ autoProvided: false })
export class StockItemRepositoryFake
  implements Pick<StockItemRepository, keyof StockItemRepository>
{
  private items: readonly StockItem[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setStockItems(items: readonly StockItem[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getStockItems(): readonly StockItem[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<StockItem>> {
    this.check();
    return selectStockItems(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly StockItem[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<StockItem> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no stock item ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: StockItemDraft): Promise<StockItem> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = stockItemMother.build({
      status: 'available',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<StockItemDraft>,
  ): Promise<StockItem> {
    const before = await this.get(id);
    if (changes.status && !canStockItemBecome(before, changes.status)) {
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

export function provideStockItemRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    StockItemRepositoryFake,
    { provide: StockItemRepository, useExisting: StockItemRepositoryFake },
  ]);
}
