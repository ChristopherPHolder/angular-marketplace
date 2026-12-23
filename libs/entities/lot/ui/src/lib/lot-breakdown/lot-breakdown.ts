import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LOT_STATUSES, Lot } from '@marketplace/entities/lot/model';

/** How many lots there are of each kind and what they add up to. */
@Component({
  selector: 'entity-lot-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './lot-breakdown.html',
  styleUrl: './lot-breakdown.scss',
})
export class LotBreakdown {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = LOT_STATUSES;
    const all = this.lots();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.estimate?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () => this.lots().find((one) => one.estimate)?.estimate?.currency ?? 'EUR',
  );
}
