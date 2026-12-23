import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { MARKET_STATUSES, Market } from '@marketplace/entities/market/model';

/** How many markets there are of each kind and what they add up to. */
@Component({
  selector: 'entity-market-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './market-breakdown.html',
  styleUrl: './market-breakdown.scss',
})
export class MarketBreakdown {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      MARKET_STATUSES;
    const all = this.markets();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.listings ?? 0), 0),
      };
    });
  });
}
