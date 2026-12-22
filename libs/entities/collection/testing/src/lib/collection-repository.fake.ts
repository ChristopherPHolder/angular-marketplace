import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CollectionRepository } from '@marketplace/entities/collection/data-access';
import {
  Collection,
  CollectionDraft,
  canCollectionBecome,
  selectCollections,
} from '@marketplace/entities/collection/model';
import { collectionMother } from './collection.mother';

/**
 * Keeps collections in memory and really lists, finds and changes them.
 * Tell it what there is with `setCollections()`.
 */
@Service({ autoProvided: false })
export class CollectionRepositoryFake
  implements Pick<CollectionRepository, keyof CollectionRepository>
{
  private items: readonly Collection[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCollections(items: readonly Collection[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCollections(): readonly Collection[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Collection>> {
    this.check();
    return selectCollections(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Collection[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Collection> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no collection ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CollectionDraft): Promise<Collection> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = collectionMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<CollectionDraft>,
  ): Promise<Collection> {
    const before = await this.get(id);
    if (changes.status && !canCollectionBecome(before, changes.status)) {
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

export function provideCollectionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CollectionRepositoryFake,
    { provide: CollectionRepository, useExisting: CollectionRepositoryFake },
  ]);
}
