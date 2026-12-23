import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';

/** Whether ads were worth it. */
@Service()
export class ReportsStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly repository = inject(CampaignRepository);
  private readonly campaignsStore = inject(CampaignsStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.campaignsStore.refresh();
  }
}
