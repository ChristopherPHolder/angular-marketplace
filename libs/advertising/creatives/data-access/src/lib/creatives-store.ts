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
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** What an ad looks like. */
@Service()
export class CreativesStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly repository = inject(CampaignRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Campaigns, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Campaign> | undefined> {
    const found = this.campaignsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Campaign | undefined> {
    return this.campaignsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async plan(draft: CampaignDraft): Promise<Campaign> {
    const campaign = await this.repository.create(draft);
    this.refresh();
    return campaign;
  }

  async change(id: string, changes: Partial<CampaignDraft>): Promise<Campaign> {
    const campaign = await this.repository.change(id, changes);
    this.refresh();
    return campaign;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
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
    return `markets/${market}/settings/advertising/creatives/${page}`;
  }
}
