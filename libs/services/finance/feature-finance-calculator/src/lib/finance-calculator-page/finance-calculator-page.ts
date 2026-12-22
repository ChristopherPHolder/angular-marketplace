import { Component, computed, inject } from '@angular/core';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ListingSummary } from '@marketplace/entities/listing/ui';
import { FinanceStore } from '@marketplace/services/finance/data-access';
import {
  ExtraPayment,
  LenderComparison,
  LoanCosts,
  LoanQuestions,
  RepaymentChart,
  RepaymentSchedule,
  RepaymentWays,
} from '@marketplace/services/finance/ui';
import {
  fitWish,
  planLoan,
  toRepaymentWay,
  usualWish,
} from '@marketplace/services/finance/util';

/** What people start with who didn't come from a listing. */
const USUAL_PRICE = 15_000;

/**
 * What something costs a month: who lends the money, in which way it is paid
 * back, and every payment. All of it stands in the address, so it can be sent to
 * whoever has to agree.
 */
@Component({
  selector: 'services-finance-calculator-page',
  imports: [
    Button,
    ExtraPayment,
    LenderComparison,
    ListingSummary,
    LoanCosts,
    LoanQuestions,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    RepaymentChart,
    RepaymentSchedule,
    RepaymentWays,
    Skeleton,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './finance-calculator-page.html',
  styleUrl: './finance-calculator-page.scss',
})
export class FinanceCalculatorPage {
  private readonly store = inject(FinanceStore);

  private readonly about = injectAddressValues(() => ({ listing: '' }));
  protected readonly listing = this.store.listing(
    () => this.about.values().listing || undefined,
  );
  private readonly address = injectAddressValues(
    () => ({
      ...usualWish(this.priceOfListing() ?? USUAL_PRICE),
      lender: '',
      way: 'equal',
      extra: 0,
    }),
    (values) => ({
      ...values,
      ...fitWish(values),
      extra: Math.max(0, values.extra),
    }),
  );
  private readonly priceOfListing = computed(() =>
    this.listing.hasValue() ? this.listing.value()?.price.amount : undefined,
  );

  protected readonly choice = computed(() => {
    const values = this.address.values();
    return { ...values, way: toRepaymentWay(values.way) };
  });
  protected readonly plan = computed(() => planLoan(this.choice()));
  /** The application starts with what is chosen here. */
  protected readonly application = computed(() => {
    const listing = this.about.values().listing;
    return {
      ...this.choice(),
      lender: this.plan().chosen?.lender.name,
      ...(listing && { listing }),
    };
  });

  constructor() {
    describePage(() => ({
      title: 'Finance calculator',
      description:
        'What it costs a month, who lends the money, and every payment until it is yours.',
    }));
  }

  protected change(changes: Partial<ReturnType<typeof this.choice>>): void {
    this.address.change(changes);
  }
}
