import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { AssetRepository } from '@marketplace/entities/asset/data-access';
import {
  Asset,
  AssetDraft,
  canAssetBecome,
  selectAssets,
} from '@marketplace/entities/asset/model';
import { assetMother } from './asset.mother';

/**
 * Keeps things to lend in memory and really lists, finds and changes them.
 * Tell it what there is with `setAssets()`.
 */
@Service({ autoProvided: false })
export class AssetRepositoryFake
  implements Pick<AssetRepository, keyof AssetRepository>
{
  private items: readonly Asset[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setAssets(items: readonly Asset[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getAssets(): readonly Asset[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Asset>> {
    this.check();
    return selectAssets(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Asset[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Asset> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no thing to lend ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: AssetDraft): Promise<Asset> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = assetMother.build({ status: 'available', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<AssetDraft>): Promise<Asset> {
    const before = await this.get(id);
    if (changes.status && !canAssetBecome(before, changes.status)) {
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

export function provideAssetRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AssetRepositoryFake,
    { provide: AssetRepository, useExisting: AssetRepositoryFake },
  ]);
}
