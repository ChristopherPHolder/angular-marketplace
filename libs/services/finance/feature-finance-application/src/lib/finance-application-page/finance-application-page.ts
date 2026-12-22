import { Component, computed, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import {
  PageHeading,
  PageLayout,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { QuoteDraft } from '@marketplace/entities/quote/model';
import { FinanceStore } from '@marketplace/services/finance/data-access';
import { LoanCosts } from '@marketplace/services/finance/ui';
import {
  costOf,
  fitOf,
  fitWish,
  planLoan,
  toRepaymentWay,
  usualWish,
} from '@marketplace/services/finance/util';
import { addDays, toDay } from '@marketplace/toolkit/dates';
import { STEPS } from '../finance-application-steps';

/** How long a bank keeps its word. */
const DAYS_TO_THINK = 14;

const VERDICTS = {
  easy: { tone: 'success', text: 'This fits well into your month.' },
  tight: {
    tone: 'warning',
    text: 'This is tight. More months or a cheaper one would leave you more to live on.',
  },
  'too-much': {
    tone: 'danger',
    text: 'After this, almost nothing would be left. A bank will probably say no.',
  },
} as const;

/** Asks a bank for the loan somebody put together in the calculator. */
@Component({
  selector: 'services-finance-application-page',
  imports: [
    Alert,
    Button,
    FormFlowView,
    FormSuccess,
    LoanCosts,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './finance-application-page.html',
  styleUrl: './finance-application-page.scss',
})
export class FinanceApplicationPage {
  private readonly store = inject(FinanceStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);

  private readonly address = injectAddressValues(
    () => ({
      ...usualWish(15_000),
      lender: '',
      way: 'equal',
      extra: 0,
      listing: '',
    }),
    (values) => ({ ...values, ...fitWish(values) }),
  );
  private readonly listing = this.store.listing(
    () => this.address.values().listing || undefined,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );
  protected readonly plan = computed(() => {
    const values = this.address.values();
    return planLoan({ ...values, way: toRepaymentWay(values.way) });
  });
  protected readonly changing = computed(() => this.address.values());

  protected readonly flow = injectFormFlow(
    'services/finance/finance-application',
    STEPS,
  );
  /** Once somebody said what they earn: whether the payment fits. */
  protected readonly verdict = computed(() => {
    const { income, costs, loans } = this.flow.answers();
    const { monthly } = costOf(this.plan().payments);
    if (typeof income !== 'number' || typeof costs !== 'number') return;
    return VERDICTS[
      fitOf(monthly, {
        income,
        costs,
        loans: typeof loans === 'number' ? loans : 0,
      })
    ];
  });
  /** The quote it became. */
  protected readonly asked = signal<string | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Finance application',
      description: 'Three short steps, and the bank answers within two days.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const quote = await this.store.apply(this.draft(), this.flow.answers());
      this.asked.set(quote.id);
    });
  }

  private draft(): QuoteDraft {
    const { chosen, loan, payments } = this.plan();
    const { currency } = this.market.configuration();
    const { monthly, total } = costOf(payments);
    return {
      title: this.texts.text('Loan over {months} months', {
        months: payments.length,
      }),
      provider: chosen?.lender.name ?? '',
      kind: 'loan',
      customerId: this.session.user()?.id ?? '',
      listingId: this.item()?.id,
      total: { amount: total, currency },
      monthly: { amount: monthly, currency },
      interest: loan.interest,
      months: payments.length,
      includes: chosen ? [chosen.lender.note] : [],
      validUntil: addDays(toDay(new Date()), DAYS_TO_THINK),
    };
  }
}
