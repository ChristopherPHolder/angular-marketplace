import { Component, computed, input, output } from '@angular/core';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import {
  Selling,
  salesUntilCheaper,
} from '@marketplace/company-site/pricing/util';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Slider } from '@marketplace/design-system/slider';
import type { Plan } from '../plans-options';

/** Asks how much somebody sells, and says from when on a larger plan pays off. */
@Component({
  selector: 'company-site-plan-advice',
  imports: [AmountPipe, CompanyTextPipe, NumberPipe, Slider, TextPipe],
  templateUrl: './plan-advice.html',
  styleUrl: './plan-advice.scss',
})
export class PlanAdvice {
  readonly plans = input.required<readonly Plan[]>();
  readonly selling = input.required<Selling>();
  readonly changed = output<{ sales: number; average: number }>();

  /** From every plan to the next larger one. */
  protected readonly turns = computed(() =>
    this.plans().flatMap((plan, index, plans) => {
      const larger = plans.at(index + 1);
      const from = larger && salesUntilCheaper(plan, larger, this.selling());
      return larger && from !== undefined
        ? [{ from, larger: larger.name, plan: plan.name }]
        : [];
    }),
  );

  protected change(changes: Partial<{ sales: number; average: number }>): void {
    const { sales, average } = this.selling();
    this.changed.emit({ sales, average, ...changes });
  }
}
