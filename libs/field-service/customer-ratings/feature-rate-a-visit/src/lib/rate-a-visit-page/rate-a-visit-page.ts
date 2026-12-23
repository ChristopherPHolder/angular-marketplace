import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { STEPS } from '../rate-a-visit-steps';

/** Say how the technician did. */
@Component({
  selector: 'field-service-rate-a-visit-page',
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
  templateUrl: './rate-a-visit-page.html',
})
export class RateAVisitPage {
  private readonly store = inject(CustomerRatingsStore);

  protected readonly flow = injectFormFlow(
    'field-service/customer-ratings/rate-a-visit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rate a visit',
      description: 'Say how the technician did.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('rate-a-visit', this.flow.answers()),
    );
  }
}
