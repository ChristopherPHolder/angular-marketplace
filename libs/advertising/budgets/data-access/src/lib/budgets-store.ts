import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';

/** What ads may cost. */
@Service()
export class BudgetsStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'advertising/budgets';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly tells = [
    {
      on: 'spend',
      topic: 'campaign.budget-spent',
      text: 'The budget of {what} is used up',
      value: 'name',
      tone: 'warning',
    },
  ] as const;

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
      this.tell('spend', changed);
    }
    this.refresh();
    return changed;
  }
}
