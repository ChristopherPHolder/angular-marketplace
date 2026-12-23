import { Component, computed, signal } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import {
  basePrice,
  cheapestPlan,
  monthlyCost,
} from '@marketplace/company-site/pricing/util';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { PlanAdvice } from '../plan-advice/plan-advice';
import { PlanFeatures } from '../plan-features/plan-features';
import { PlansOptions, readPlansOptions } from '../plans-options';

/**
 * What it costs to sell here. Somebody says how much they sell, and sees what
 * every plan would cost them, also when the free one is the best.
 */
@Component({
  selector: 'company-site-plans-widget',
  imports: [
    AmountPipe,
    Badge,
    Button,
    CompanyTextPipe,
    MarketLink,
    Part,
    PlanAdvice,
    PlanFeatures,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './plans-widget.html',
  styleUrl: './plans-widget.scss',
})
export class PlansWidget {
  private readonly widget = injectWidget<PlansOptions>();

  protected readonly options = readPlansOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly hasYearly = this.options.plans.some(
    ({ monthly, yearly = monthly }) => yearly !== monthly,
  );
  protected readonly pays = signal('monthly');
  /** Nothing until somebody says how much they sell. */
  protected readonly sells = signal<
    { sales: number; average: number } | undefined
  >(undefined);

  protected readonly selling = computed(() => ({
    ...(this.sells() ?? { sales: 20, average: 40 }),
    paysYearly: this.pays() === 'yearly',
  }));
  protected readonly plans = computed(() => {
    const selling = this.selling();
    const best = this.sells() && cheapestPlan(this.options.plans, selling);
    return this.options.plans.map((plan) => ({
      ...plan,
      price: basePrice(plan, selling.paysYearly),
      isBest: plan === best,
      cost: this.sells() && monthlyCost(plan, selling),
    }));
  });
}
