import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { TILL_STATUSES, Till } from '@marketplace/entities/till/model';

/** How many tills there are of each kind and what they add up to. */
@Component({
  selector: 'entity-till-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './till-breakdown.html',
  styleUrl: './till-breakdown.scss',
})
export class TillBreakdown {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = TILL_STATUSES;
    const all = this.tills();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.float?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.tills().find((one) => one.float)?.float?.currency ?? 'EUR',
  );
}
