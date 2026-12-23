import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';
import { STEPS } from '../send-a-renewal-offer-steps';

/** Ask before the cover lapses. */
@Component({
  selector: 'insurance-send-a-renewal-offer-page',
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
  templateUrl: './send-a-renewal-offer-page.html',
})
export class SendARenewalOfferPage {
  private readonly store = inject(RenewalsDeskStore);

  protected readonly flow = injectFormFlow(
    'insurance/renewals-desk/send-a-renewal-offer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send a renewal offer',
      description: 'Ask before the cover lapses.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-a-renewal-offer', this.flow.answers()),
    );
  }
}
