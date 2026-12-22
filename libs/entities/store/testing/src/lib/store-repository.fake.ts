import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { StoreRepository } from '@marketplace/entities/store/data-access';
import {
  Store,
  StoreDraft,
  canStoreBecome,
  selectStores,
} from '@marketplace/entities/store/model';
import { storeMother } from './store.mother';

/**
 * Keeps stores in memory and really lists, finds and changes them.
 * Tell it what there is with `setStores()`.
 */
@Service({ autoProvided: false })
export class StoreRepositoryFake
  implements Pick<StoreRepository, keyof StoreRepository>
{
  private items: readonly Store[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setStores(items: readonly Store[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getStores(): readonly Store[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Store>> {
    this.check();
    return selectStores(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Store[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Store> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no store ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: StoreDraft): Promise<Store> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = storeMother.build({ status: 'planned', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<StoreDraft>): Promise<Store> {
    const before = await this.get(id);
    if (changes.status && !canStoreBecome(before, changes.status)) {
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

export function provideStoreRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    StoreRepositoryFake,
    { provide: StoreRepository, useExisting: StoreRepositoryFake },
  ]);
}
