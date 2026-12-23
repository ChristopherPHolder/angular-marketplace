import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferTitlePipe } from '../offer-title-pipe';

/** What happened to one offer and what is still ahead, from its dates. */
@Component({
  selector: 'entity-offer-activity',
  imports: [DatePipe, NumberPipe, OfferTitlePipe, TextPipe],
  templateUrl: './offer-activity.html',
  styleUrl: './offer-activity.scss',
})
export class OfferActivity {
  readonly offer = input.required<Offer>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Made', at: this.offer().madeAt },
      { label: 'Valid until', at: this.offer().expiresAt },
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
