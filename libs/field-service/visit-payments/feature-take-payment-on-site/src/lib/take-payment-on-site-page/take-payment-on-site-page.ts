import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VisitPaymentsStore } from '@marketplace/field-service/visit-payments/data-access';
import { STEPS } from '../take-payment-on-site-steps';

/** Settle the bill before you leave. */
@Component({
  selector: 'field-service-take-payment-on-site-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './take-payment-on-site-page.html',
})
export class TakePaymentOnSitePage {
  private readonly store = inject(VisitPaymentsStore);

  protected readonly flow = injectFormFlow(
    'field-service/visit-payments/take-payment-on-site',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Take payment on site',
      description: 'Settle the bill before you leave.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('take-payment-on-site', this.flow.answers()),
    );
  }
}
