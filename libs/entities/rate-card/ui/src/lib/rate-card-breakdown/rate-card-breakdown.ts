import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
} from '@marketplace/entities/rate-card/model';

/** How many rate cards there are of each kind and what they add up to. */
@Component({
  selector: 'entity-rate-card-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './rate-card-breakdown.html',
  styleUrl: './rate-card-breakdown.scss',
})
export class RateCardBreakdown {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'zone'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? RATE_CARD_STATUSES : RATE_CARD_ZONE_OPTIONS;
    const all = this.rateCards();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.base?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.rateCards().find((one) => one.base)?.base?.currency ?? 'EUR',
  );
}
