import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { RateCard } from '@marketplace/entities/rate-card/model';

import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** What happened to one rate card and what is still ahead, from its dates. */
@Component({
  selector: 'entity-rate-card-activity',
  imports: [DatePipe, NumberPipe, RateCardTitlePipe, TextPipe],
  templateUrl: './rate-card-activity.html',
  styleUrl: './rate-card-activity.scss',
})
export class RateCardActivity {
  readonly rateCard = input.required<RateCard>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Valid from', at: this.rateCard().validFrom }]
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
