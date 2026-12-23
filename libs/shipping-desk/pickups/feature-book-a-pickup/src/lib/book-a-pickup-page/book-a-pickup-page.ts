import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PickupsStore } from '@marketplace/shipping-desk/pickups/data-access';
import { STEPS } from '../book-a-pickup-steps';

/** Somebody comes and takes the parcels. */
@Component({
  selector: 'shipping-desk-book-a-pickup-page',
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
  templateUrl: './book-a-pickup-page.html',
})
export class BookAPickupPage {
  private readonly store = inject(PickupsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/pickups/book-a-pickup',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a pickup',
      description: 'Somebody comes and takes the parcels.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-pickup', this.flow.answers()),
    );
  }
}
