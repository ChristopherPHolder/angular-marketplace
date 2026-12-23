import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MembersStore } from '@marketplace/community/members/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** What people made of what they bought. */
@Service()
export class StoriesStore {
  private readonly guidesLoader = inject(GuideLoader);
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly repository = inject(GuideRepository);
  private readonly members = inject(MembersStore);
  private readonly version = signal(0);

  /** Guides, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Guide> | undefined> {
    const found = this.guidesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Guide | undefined> {
    return this.guidesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async publish(draft: GuideDraft): Promise<Guide> {
    const guide = await this.repository.create(draft);
    this.refresh();
    return guide;
  }

  async change(id: string, changes: Partial<GuideDraft>): Promise<Guide> {
    const guide = await this.repository.change(id, changes);
    this.refresh();
    return guide;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.members.refresh();
  }

  mediaAssets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    return this.mediaAssetsLoader.list(request);
  }

  mediaAsset(
    id: () => string | undefined,
  ): ResourceRef<MediaAsset | undefined> {
    return this.mediaAssetsLoader.one(id);
  }
}
