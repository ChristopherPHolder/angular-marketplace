import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
import { PolicyLoader } from '@marketplace/entities/policy/data-access';
import { Policy } from '@marketplace/entities/policy/model';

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

/** Pictures that show goods truthfully. */
@Service()
export class PhotoStandardsStore {
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly repository = inject(MediaAssetRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  policies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    return this.policiesLoader.list(request);
  }

  policy(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `ask-for-new-photos`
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
        kind: `quality/photo-standards/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/quality/photo-standards/${page}`;
  }
}
