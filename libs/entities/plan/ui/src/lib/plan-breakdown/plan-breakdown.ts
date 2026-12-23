import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PLAN_PERIOD_OPTIONS,
  PLAN_STATUSES,
  Plan,
} from '@marketplace/entities/plan/model';

/** How many plans there are of each kind and what they add up to. */
@Component({
  selector: 'entity-plan-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './plan-breakdown.html',
  styleUrl: './plan-breakdown.scss',
})
export class PlanBreakdown {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'period'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? PLAN_STATUSES : PLAN_PERIOD_OPTIONS;
    const all = this.plans();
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
    () => this.plans().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
