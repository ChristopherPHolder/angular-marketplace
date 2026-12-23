import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ResaleStore } from '@marketplace/venues/resale/data-access';
import { STEPS } from '../offer-my-ticket-steps';

/** Say what you want for it. The limit keeps it fair. */
@Component({
  selector: 'venues-offer-my-ticket-page',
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
  templateUrl: './offer-my-ticket-page.html',
})
export class OfferMyTicketPage {
  private readonly store = inject(ResaleStore);

  protected readonly flow = injectFormFlow(
    'venues/resale/offer-my-ticket',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Offer my ticket',
      description: 'Say what you want for it. The limit keeps it fair.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('offer-my-ticket', this.flow.answers()),
    );
  }
}
