import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { CreativesStore } from '@marketplace/advertising/creatives/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import {
  Campaign,
  CampaignDraft,
  CampaignStatus,
  nextCampaignStatuses,
} from '@marketplace/entities/campaign/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CampaignStatus>[] = [
  { value: 'running', label: 'Start' },
  { value: 'paused', label: 'Pause' },
  { value: 'ended', label: 'End it', isFinal: true },
];

/** Being seen for money. */
@Service()
export class CampaignsStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly repository = inject(CampaignRepository);
  private readonly budgets = inject(BudgetsStore);
  private readonly creatives = inject(CreativesStore);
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

  /** What can be done with this one now. */
  steps(campaign: Campaign): readonly NextStep<CampaignStatus>[] {
    const next = nextCampaignStatuses(campaign);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(campaign: Campaign, status: CampaignStatus): Promise<Campaign> {
    const moved = await this.repository.change(campaign.id, { status });
    this.refresh();
    return moved;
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
    this.budgets.refresh();
    this.creatives.refresh();
  }
}
