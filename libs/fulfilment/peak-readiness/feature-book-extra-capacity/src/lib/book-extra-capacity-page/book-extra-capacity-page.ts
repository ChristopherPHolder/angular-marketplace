import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PeakReadinessStore } from '@marketplace/fulfilment/peak-readiness/data-access';
import { STEPS } from '../book-extra-capacity-steps';

/** More hands, more space or a late truck. */
@Component({
  selector: 'fulfilment-book-extra-capacity-page',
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
  templateUrl: './book-extra-capacity-page.html',
})
export class BookExtraCapacityPage {
  private readonly store = inject(PeakReadinessStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/peak-readiness/book-extra-capacity',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book extra capacity',
      description: 'More hands, more space or a late truck.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-extra-capacity', this.flow.answers()),
    );
  }
}
