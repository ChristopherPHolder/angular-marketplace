import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
  canMediaAssetBecome,
  selectMediaAssets,
} from '@marketplace/entities/media-asset/model';
import { mediaAssetMother } from './media-asset.mother';

/**
 * Keeps files in memory and really lists, finds and changes them.
 * Tell it what there is with `setMediaAssets()`.
 */
@Service({ autoProvided: false })
export class MediaAssetRepositoryFake
  implements Pick<MediaAssetRepository, keyof MediaAssetRepository>
{
  private items: readonly MediaAsset[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setMediaAssets(items: readonly MediaAsset[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getMediaAssets(): readonly MediaAsset[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<MediaAsset>> {
    this.check();
    return selectMediaAssets(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly MediaAsset[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<MediaAsset> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no file ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: MediaAssetDraft): Promise<MediaAsset> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = mediaAssetMother.build({
      status: 'processing',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<MediaAssetDraft>,
  ): Promise<MediaAsset> {
    const before = await this.get(id);
    if (changes.status && !canMediaAssetBecome(before, changes.status)) {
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

export function provideMediaAssetRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MediaAssetRepositoryFake,
    { provide: MediaAssetRepository, useExisting: MediaAssetRepositoryFake },
  ]);
}
