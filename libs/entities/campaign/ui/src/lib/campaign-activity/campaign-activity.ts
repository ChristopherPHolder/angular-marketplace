import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Campaign } from '@marketplace/entities/campaign/model';

import { CampaignTitlePipe } from '../campaign-title-pipe';

/** What happened to one campaign and what is still ahead, from its dates. */
@Component({
  selector: 'entity-campaign-activity',
  imports: [CampaignTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './campaign-activity.html',
  styleUrl: './campaign-activity.scss',
})
export class CampaignActivity {
  readonly campaign = input.required<Campaign>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.campaign().startsAt },
      { label: 'Ends', at: this.campaign().endsAt },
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
