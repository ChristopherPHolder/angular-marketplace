import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  APP_STATUSES,
  App,
} from '@marketplace/entities/app/model';

/** How many apps there are of each kind and what they add up to. */
@Component({
  selector: 'entity-app-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './app-breakdown.html',
  styleUrl: './app-breakdown.scss',
})
export class AppBreakdown {
  readonly apps = input.required<readonly App[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'category' | 'pricing'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? APP_STATUSES
        : by === 'category'
          ? APP_CATEGORY_OPTIONS
          : APP_PRICING_OPTIONS;
    const all = this.apps();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.apps().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
