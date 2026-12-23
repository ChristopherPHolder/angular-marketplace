import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';
import { STEPS } from '../book-a-slot-steps';

/** Take a place on the storefront for your promotion. */
@Component({
  selector: 'merchandising-book-a-slot-page',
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
  templateUrl: './book-a-slot-page.html',
})
export class BookASlotPage {
  private readonly store = inject(SlotsStore);

  protected readonly flow = injectFormFlow(
    'merchandising/slots/book-a-slot',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a slot',
      description: 'Take a place on the storefront for your promotion.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-slot', this.flow.answers()),
    );
  }
}
