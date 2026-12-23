import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';

/** What ads may cost. */
@Service()
export class BudgetsStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly repository = inject(CampaignRepository);
  private readonly notifications = inject(Notifications);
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

  /** Takes money from the budget. Nothing left pauses the campaign. */
  async spend(campaign: Campaign, amount: number): Promise<Campaign> {
    const { budget } = campaign;
    const spent = {
      currency: budget?.currency ?? ('EUR' as const),
      amount: (campaign.spent?.amount ?? 0) + amount,
    };
    const isUsedUp = !!budget && spent.amount >= budget.amount;
    const changes = { spent, ...(isUsedUp && { status: 'paused' as const }) };
    const changed = await this.repository.change(campaign.id, changes);
    if (isUsedUp) {
      this.notifications.push({
        topic: 'campaign.budget-spent',
        text: 'The budget of {what} is used up',
        values: { what: changed.name },
        tone: 'warning',
      });
    }
    this.refresh();
    return changed;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
