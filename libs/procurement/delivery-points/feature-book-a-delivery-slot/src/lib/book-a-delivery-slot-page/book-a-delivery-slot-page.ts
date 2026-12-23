import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import { STEPS } from '../book-a-delivery-slot-steps';

/** Reserve a time at the dock before the truck sets off. */
@Component({
  selector: 'procurement-book-a-delivery-slot-page',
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
  templateUrl: './book-a-delivery-slot-page.html',
})
export class BookADeliverySlotPage {
  private readonly store = inject(DeliveryPointsStore);

  protected readonly flow = injectFormFlow(
    'procurement/delivery-points/book-a-delivery-slot',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a delivery slot',
      description: 'Reserve a time at the dock before the truck sets off.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-delivery-slot', this.flow.answers()),
    );
  }
}
