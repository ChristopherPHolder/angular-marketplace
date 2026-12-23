import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/rentals/home/data-access';
import { STEPS } from '../extend-a-rental-steps';

/** Keep it a little longer, if nobody else has booked it. */
@Component({
  selector: 'rentals-extend-a-rental-page',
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
  templateUrl: './extend-a-rental-page.html',
})
export class ExtendARentalPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'rentals/home/extend-a-rental',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Extend a rental',
      description: 'Keep it a little longer, if nobody else has booked it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('extend-a-rental', this.flow.answers()),
    );
  }
}
