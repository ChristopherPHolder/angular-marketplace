import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import { STEPS } from '../request-trader-details-steps';

/** The law wants these details before someone trades. */
@Component({
  selector: 'trust-safety-request-trader-details-page',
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
  templateUrl: './request-trader-details-page.html',
})
export class RequestTraderDetailsPage {
  private readonly store = inject(TraderChecksStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/trader-checks/request-trader-details',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request trader details',
      description: 'The law wants these details before someone trades.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-trader-details', this.flow.answers()),
    );
  }
}
