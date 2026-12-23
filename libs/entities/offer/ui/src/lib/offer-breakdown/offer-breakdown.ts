import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { OFFER_STATUSES, Offer } from '@marketplace/entities/offer/model';

/** How many offers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-offer-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './offer-breakdown.html',
  styleUrl: './offer-breakdown.scss',
})
export class OfferBreakdown {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = OFFER_STATUSES;
    const all = this.offers();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.offers().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
