import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { COVER_STATUSES, Cover } from '@marketplace/entities/cover/model';

/** How many covers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-cover-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './cover-breakdown.html',
  styleUrl: './cover-breakdown.scss',
})
export class CoverBreakdown {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = COVER_STATUSES;
    const all = this.covers();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.premium?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () => this.covers().find((one) => one.premium)?.premium?.currency ?? 'EUR',
  );
}
