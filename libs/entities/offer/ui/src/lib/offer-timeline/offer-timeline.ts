import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferTitlePipe } from '../offer-title-pipe';

/** Offers in the order of valid until, month by month. */
@Component({
  selector: 'entity-offer-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    OfferTitlePipe,
    TextPipe,
  ],
  templateUrl: './offer-timeline.html',
  styleUrl: './offer-timeline.scss',
})
export class OfferTimeline {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.offers()
      .filter((one) => one.expiresAt)
      .sort((a, b) => (a.expiresAt ?? '').localeCompare(b.expiresAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Offer[]>();
    for (const one of dated) {
      const month = (one.expiresAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
