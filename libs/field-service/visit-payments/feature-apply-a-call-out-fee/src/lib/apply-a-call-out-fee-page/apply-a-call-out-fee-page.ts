import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VisitPaymentsStore } from '@marketplace/field-service/visit-payments/data-access';
import { STEPS } from '../apply-a-call-out-fee-steps';

/** Charge for a trip that found nothing to fix or nobody home. */
@Component({
  selector: 'field-service-apply-a-call-out-fee-page',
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
  templateUrl: './apply-a-call-out-fee-page.html',
})
export class ApplyACallOutFeePage {
  private readonly store = inject(VisitPaymentsStore);

  protected readonly flow = injectFormFlow(
    'field-service/visit-payments/apply-a-call-out-fee',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Apply a call-out fee',
      description:
        'Charge for a trip that found nothing to fix or nobody home.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('apply-a-call-out-fee', this.flow.answers()),
    );
  }
}
