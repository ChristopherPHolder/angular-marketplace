import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { REPAIR_STATUSES, Repair } from '@marketplace/entities/repair/model';

/** How many repairs there are of each kind and what they add up to. */
@Component({
  selector: 'entity-repair-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './repair-breakdown.html',
  styleUrl: './repair-breakdown.scss',
})
export class RepairBreakdown {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      REPAIR_STATUSES;
    const all = this.repairs();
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
    () =>
      this.repairs().find((one) => one.estimate)?.estimate?.currency ?? 'EUR',
  );
}
