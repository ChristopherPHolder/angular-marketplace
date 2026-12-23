import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { WasteStore } from '@marketplace/sustainability/waste/data-access';
import { STEPS } from '../book-a-waste-collection-steps';

/** Have containers emptied or bulky waste fetched. */
@Component({
  selector: 'sustainability-book-a-waste-collection-page',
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
  templateUrl: './book-a-waste-collection-page.html',
})
export class BookAWasteCollectionPage {
  private readonly store = inject(WasteStore);

  protected readonly flow = injectFormFlow(
    'sustainability/waste/book-a-waste-collection',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a waste collection',
      description: 'Have containers emptied or bulky waste fetched.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-waste-collection', this.flow.answers()),
    );
  }
}
