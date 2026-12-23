import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NegotiationsStore } from '@marketplace/quoting/negotiations/data-access';
import { STEPS } from '../send-a-counter-offer-steps';

/** Answer with new numbers and a reason. */
@Component({
  selector: 'quoting-send-a-counter-offer-page',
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
  templateUrl: './send-a-counter-offer-page.html',
})
export class SendACounterOfferPage {
  private readonly store = inject(NegotiationsStore);

  protected readonly flow = injectFormFlow(
    'quoting/negotiations/send-a-counter-offer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send a counter offer',
      description: 'Answer with new numbers and a reason.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-a-counter-offer', this.flow.answers()),
    );
  }
}
