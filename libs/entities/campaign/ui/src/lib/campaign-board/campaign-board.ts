import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
  Campaign,
} from '@marketplace/entities/campaign/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CampaignTitlePipe } from '../campaign-title-pipe';

/** Campaigns in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-campaign-board',
  imports: [CampaignTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './campaign-board.html',
  styleUrl: './campaign-board.scss',
})
export class CampaignBoard {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CAMPAIGN_STATUSES.map((status) => {
      const all = this.campaigns().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.campaigns().find((one) => one.budget)?.budget?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CAMPAIGN_GOAL_OPTIONS = CAMPAIGN_GOAL_OPTIONS;
  protected readonly CAMPAIGN_PLACEMENT_OPTIONS = CAMPAIGN_PLACEMENT_OPTIONS;
}
