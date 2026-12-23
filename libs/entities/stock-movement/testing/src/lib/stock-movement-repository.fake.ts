import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { StockMovementRepository } from '@marketplace/entities/stock-movement/data-access';
import {
  StockMovement,
  StockMovementDraft,
  canStockMovementBecome,
  selectStockMovements,
} from '@marketplace/entities/stock-movement/model';
import { stockMovementMother } from './stock-movement.mother';

/**
 * Keeps stock movements in memory and really lists, finds and changes them.
 * Tell it what there is with `setStockMovements()`.
 */
@Service({ autoProvided: false })
export class StockMovementRepositoryFake
  implements Pick<StockMovementRepository, keyof StockMovementRepository>
{
  private items: readonly StockMovement[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setStockMovements(items: readonly StockMovement[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getStockMovements(): readonly StockMovement[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<StockMovement>> {
    this.check();
    return selectStockMovements(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly StockMovement[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<StockMovement> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no stock movement ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: StockMovementDraft): Promise<StockMovement> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = stockMovementMother.build({
      status: 'planned',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<StockMovementDraft>,
  ): Promise<StockMovement> {
    const before = await this.get(id);
    if (changes.status && !canStockMovementBecome(before, changes.status)) {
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

export function provideStockMovementRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    StockMovementRepositoryFake,
    {
      provide: StockMovementRepository,
      useExisting: StockMovementRepositoryFake,
    },
  ]);
}
