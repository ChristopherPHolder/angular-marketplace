import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import { STEPS } from '../new-intake-request-steps';

/** For anything that needs advice, a contract or a new supplier. */
@Component({
  selector: 'procurement-new-intake-request-page',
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
  templateUrl: './new-intake-request-page.html',
})
export class NewIntakeRequestPage {
  private readonly store = inject(BuyerIntakeStore);

  protected readonly flow = injectFormFlow(
    'procurement/buyer-intake/new-intake-request',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'New intake request',
      description:
        'For anything that needs advice, a contract or a new supplier.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('new-intake-request', this.flow.answers()),
    );
  }
}
