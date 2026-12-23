import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import { ArticleLoader } from '@marketplace/entities/article/data-access';
import { Article } from '@marketplace/entities/article/model';
import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
  MarketingCampaignStatus,
  nextMarketingCampaignStatuses,
} from '@marketplace/entities/marketing-campaign/model';
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MarketingCampaignStatus>[] = [
  { value: 'running', label: 'Start' },
  { value: 'paused', label: 'Pause' },
  { value: 'done', label: 'Mark as done' },
];

/** Pages that a campaign leads to. */
@Service()
export class LandingPagesStore {
  private readonly marketingCampaignsLoader = inject(MarketingCampaignLoader);
  private readonly articlesLoader = inject(ArticleLoader);
  private readonly repository = inject(MarketingCampaignRepository);
  private readonly campaigns = inject(CampaignsStore);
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

  /** What can be done with this one now. */
  steps(
    marketingCampaign: MarketingCampaign,
  ): readonly NextStep<MarketingCampaignStatus>[] {
    const next = nextMarketingCampaignStatuses(marketingCampaign);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    marketingCampaign: MarketingCampaign,
    status: MarketingCampaignStatus,
  ): Promise<MarketingCampaign> {
    const moved = await this.repository.change(marketingCampaign.id, {
      status,
    });
    this.refresh();
    return moved;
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.campaigns.refresh();
  }

  articles(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Article> | undefined> {
    return this.articlesLoader.list(request);
  }

  article(id: () => string | undefined): ResourceRef<Article | undefined> {
    return this.articlesLoader.one(id);
  }
}
