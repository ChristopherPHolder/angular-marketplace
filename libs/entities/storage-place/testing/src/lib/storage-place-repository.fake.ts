import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { StoragePlaceRepository } from '@marketplace/entities/storage-place/data-access';
import {
  StoragePlace,
  StoragePlaceDraft,
  canStoragePlaceBecome,
  selectStoragePlaces,
} from '@marketplace/entities/storage-place/model';
import { storagePlaceMother } from './storage-place.mother';

/**
 * Keeps storage places in memory and really lists, finds and changes them.
 * Tell it what there is with `setStoragePlaces()`.
 */
@Service({ autoProvided: false })
export class StoragePlaceRepositoryFake
  implements Pick<StoragePlaceRepository, keyof StoragePlaceRepository>
{
  private items: readonly StoragePlace[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setStoragePlaces(items: readonly StoragePlace[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getStoragePlaces(): readonly StoragePlace[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<StoragePlace>> {
    this.check();
    return selectStoragePlaces(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly StoragePlace[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<StoragePlace> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no storage place ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: StoragePlaceDraft): Promise<StoragePlace> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = storagePlaceMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<StoragePlaceDraft>,
  ): Promise<StoragePlace> {
    const before = await this.get(id);
    if (changes.status && !canStoragePlaceBecome(before, changes.status)) {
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

export function provideStoragePlaceRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    StoragePlaceRepositoryFake,
    {
      provide: StoragePlaceRepository,
      useExisting: StoragePlaceRepositoryFake,
    },
  ]);
}
