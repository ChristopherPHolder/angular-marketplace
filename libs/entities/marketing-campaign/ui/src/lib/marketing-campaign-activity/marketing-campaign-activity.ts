import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';

import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** What happened to one marketing campaign and what is still ahead, from its dates. */
@Component({
  selector: 'entity-marketing-campaign-activity',
  imports: [DatePipe, MarketingCampaignTitlePipe, NumberPipe, TextPipe],
  templateUrl: './marketing-campaign-activity.html',
  styleUrl: './marketing-campaign-activity.scss',
})
export class MarketingCampaignActivity {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.marketingCampaign().startsAt },
      { label: 'Ends', at: this.marketingCampaign().endsAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
