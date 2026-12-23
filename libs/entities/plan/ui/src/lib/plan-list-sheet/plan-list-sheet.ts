import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PLAN_PERIOD_OPTIONS, Plan } from '@marketplace/entities/plan/model';

import { PlanTitlePipe } from '../plan-title-pipe';

/** All plans as one table for paper, with sums below. */
@Component({
  selector: 'entity-plan-list-sheet',
  imports: [MoneyPipe, NumberPipe, PlanTitlePipe, TextPipe],
  templateUrl: './plan-list-sheet.html',
  styleUrl: './plan-list-sheet.scss',
})
export class PlanListSheet {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.plans();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      trialDays: all.reduce((total, one) => total + (one.trialDays ?? 0), 0),
      subscribers: all.reduce(
        (total, one) => total + (one.subscribers ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.plans().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PLAN_PERIOD_OPTIONS = PLAN_PERIOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
