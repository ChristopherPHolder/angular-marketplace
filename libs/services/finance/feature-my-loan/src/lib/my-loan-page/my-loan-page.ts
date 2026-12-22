import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Progress } from '@marketplace/design-system/progress';
import { LoadingState, Skeleton } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { FinanceStore } from '@marketplace/services/finance/data-access';
import {
  ExtraPayment,
  RepaymentChart,
  RepaymentSchedule,
} from '@marketplace/services/finance/ui';
import {
  loanFor,
  progressOf,
  repay,
  restOf,
} from '@marketplace/services/finance/util';
import { addMonths, toDay } from '@marketplace/toolkit/dates';

/** A loan somebody has: what is paid, what is left, and how to be done sooner. */
@Component({
  selector: 'services-my-loan-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    DatePipe,
    ExtraPayment,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    Progress,
    RepaymentChart,
    RepaymentSchedule,
    Skeleton,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './my-loan-page.html',
  styleUrl: './my-loan-page.scss',
})
export class MyLoanPage {
  private readonly store = inject(FinanceStore);
  private readonly id = injectRouteId();
  protected readonly quote = this.store.loan(this.id);

  /** Undefined until the bank and its customer agreed. */
  protected readonly running = computed(() => {
    const quote = this.quote.hasValue() ? this.quote.value() : undefined;
    if (quote?.status !== 'accepted' || quote.kind !== 'loan') return;
    const { monthly, months = 0, interest = 0 } = quote;
    if (!monthly || !months) return;
    const loan = {
      amount: loanFor({ monthly: monthly.amount, months, interest }),
      months,
      interest,
    };
    const payments = repay(loan);
    const first = addMonths(quote.createdAt.slice(0, 10), 1);
    const progress = progressOf(payments, first, toDay(new Date()));
    return {
      quote,
      payments,
      first,
      progress,
      amount: loan.amount,
      repaid: loan.amount - progress.left,
      rest: restOf(loan, progress),
    };
  });

  protected readonly extra = signal(0);
  protected readonly asking = new Attempt();
  protected readonly isAsked = signal(false);

  constructor() {
    describePage(() => ({
      title: 'My loan',
      description: 'What is paid, what is left, and how to be done sooner.',
      isPrivate: true,
    }));
  }

  protected async askToPayMore(): Promise<void> {
    const loan = this.running()?.quote;
    if (!loan) return;
    this.isAsked.set(
      await this.asking.run(() => this.store.askToPayMore(loan, this.extra())),
    );
  }
}
