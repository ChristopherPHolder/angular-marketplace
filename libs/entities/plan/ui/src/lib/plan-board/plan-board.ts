import { Component, computed, input } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PlanTitlePipe } from '../plan-title-pipe';

/** Plans in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-plan-board',
  imports: [MarketLink, MoneyPipe, NumberPipe, PlanTitlePipe, TextPipe],
  templateUrl: './plan-board.html',
  styleUrl: './plan-board.scss',
})
export class PlanBoard {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PLAN_STATUSES.map((status) => {
      const all = this.plans().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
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
}
