import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { CARRIER_STATUSES, Carrier } from '@marketplace/entities/carrier/model';

/** How many carriers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-carrier-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './carrier-breakdown.html',
  styleUrl: './carrier-breakdown.scss',
})
export class CarrierBreakdown {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      CARRIER_STATUSES;
    const all = this.carriers();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.maxWeight ?? 0), 0),
      };
    });
  });
}
