import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../set-a-settlement-currency-steps';

/** Choose what sellers are paid in. */
@Component({
  selector: 'cross-border-set-a-settlement-currency-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './set-a-settlement-currency-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class SetASettlementCurrencyPage {
  private readonly store = inject(ExchangeRiskStore);

  protected readonly kept = this.store.settings('set-a-settlement-currency');

  protected readonly flow = injectFormFlow(
    'cross-border/exchange-risk/set-a-settlement-currency',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set a settlement currency',
      description: 'Choose what sellers are paid in.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-a-settlement-currency', this.flow.answers()),
    );
  }
}
