import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
} from '@marketplace/entities/marketing-campaign/model';

/** The year of the marketing team, in time and in money. */
@Service()
export class PlanStore {
  private readonly marketingCampaignsLoader = inject(MarketingCampaignLoader);
  private readonly repository = inject(MarketingCampaignRepository);
  private readonly version = signal(0);

  /** Marketing campaigns, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MarketingCampaign> | undefined> {
    const found = this.marketingCampaignsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(
    id: () => string | undefined,
  ): ResourceRef<MarketingCampaign | undefined> {
    return this.marketingCampaignsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: MarketingCampaignDraft): Promise<MarketingCampaign> {
    const marketingCampaign = await this.repository.create(draft);
    this.refresh();
    return marketingCampaign;
  }

  async change(
    id: string,
    changes: Partial<MarketingCampaignDraft>,
  ): Promise<MarketingCampaign> {
    const marketingCampaign = await this.repository.change(id, changes);
    this.refresh();
    return marketingCampaign;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
