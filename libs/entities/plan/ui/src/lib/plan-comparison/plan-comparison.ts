import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PLAN_PERIOD_OPTIONS, Plan } from '@marketplace/entities/plan/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PlanTitlePipe } from '../plan-title-pipe';

/** Up to four plans next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-plan-comparison',
  imports: [MarketLink, MoneyPipe, NumberPipe, PlanTitlePipe, TextPipe],
  templateUrl: './plan-comparison.html',
  styleUrl: './plan-comparison.scss',
})
export class PlanComparison {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.plans()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.plans().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    trialDays: [...this.compared()].sort(
      (a, b) => (b.trialDays ?? 0) - (a.trialDays ?? 0),
    )[0]?.id,
    subscribers: [...this.compared()].sort(
      (a, b) => (b.subscribers ?? 0) - (a.subscribers ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Plan): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PLAN_PERIOD_OPTIONS = PLAN_PERIOD_OPTIONS;
}
