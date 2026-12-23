import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';
import {
  MediaAssetLoader,
  MediaAssetRepository,
} from '@marketplace/entities/media-asset/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
  MediaAssetStatus,
  nextMediaAssetStatuses,
} from '@marketplace/entities/media-asset/model';
import { ItemsStore } from '@marketplace/product-data/items/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MediaAssetStatus>[] = [
  { value: 'ready', label: 'Ready for pickup' },
  { value: 'rejected', label: 'Reject', isFinal: true },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Pictures of items. */
@Service()
export class PicturesStore {
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(MediaAssetRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly itemsStore = inject(ItemsStore);
  private readonly version = signal(0);

  /** Files, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    const found = this.mediaAssetsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<MediaAsset | undefined> {
    return this.mediaAssetsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'processing' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(mediaAsset: MediaAsset): readonly NextStep<MediaAssetStatus>[] {
    const next = nextMediaAssetStatuses(mediaAsset);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    mediaAsset: MediaAsset,
    status: MediaAssetStatus,
  ): Promise<MediaAsset> {
    const moved = await this.repository.change(mediaAsset.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: MediaAssetDraft): Promise<MediaAsset> {
    const mediaAsset = await this.repository.create(draft);
    this.refresh();
    return mediaAsset;
  }

  async change(
    id: string,
    changes: Partial<MediaAssetDraft>,
  ): Promise<MediaAsset> {
    const mediaAsset = await this.repository.change(id, changes);
    this.refresh();
    return mediaAsset;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.itemsStore.refresh();
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `assign-pictures`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `product-data/pictures/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
