import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FreightStore } from '@marketplace/shipping-desk/freight/data-access';
import { STEPS } from '../book-a-freight-slot-steps';

/** A time at the dock, so the truck doesn’t wait. */
@Component({
  selector: 'shipping-desk-book-a-freight-slot-page',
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
  templateUrl: './book-a-freight-slot-page.html',
})
export class BookAFreightSlotPage {
  private readonly store = inject(FreightStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/freight/book-a-freight-slot',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a freight slot',
      description: 'A time at the dock, so the truck doesn’t wait.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-freight-slot', this.flow.answers()),
    );
  }
}
