import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CatalogRepository } from '@marketplace/entities/catalog/data-access';
import {
  Catalog,
  CatalogDraft,
  canCatalogBecome,
  selectCatalogs,
} from '@marketplace/entities/catalog/model';
import { catalogMother } from './catalog.mother';

/**
 * Keeps catalogs in memory and really lists, finds and changes them.
 * Tell it what there is with `setCatalogs()`.
 */
@Service({ autoProvided: false })
export class CatalogRepositoryFake
  implements Pick<CatalogRepository, keyof CatalogRepository>
{
  private items: readonly Catalog[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCatalogs(items: readonly Catalog[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCatalogs(): readonly Catalog[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Catalog>> {
    this.check();
    return selectCatalogs(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Catalog[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Catalog> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no catalog ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CatalogDraft): Promise<Catalog> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = catalogMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CatalogDraft>): Promise<Catalog> {
    const before = await this.get(id);
    if (changes.status && !canCatalogBecome(before, changes.status)) {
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

export function provideCatalogRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CatalogRepositoryFake,
    { provide: CatalogRepository, useExisting: CatalogRepositoryFake },
  ]);
}
