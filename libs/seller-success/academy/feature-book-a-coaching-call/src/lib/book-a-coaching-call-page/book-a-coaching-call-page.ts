import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import { STEPS } from '../book-a-coaching-call-steps';

/** Talk with somebody who has sold a lot. */
@Component({
  selector: 'seller-success-book-a-coaching-call-page',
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
  templateUrl: './book-a-coaching-call-page.html',
})
export class BookACoachingCallPage {
  private readonly store = inject(AcademyStore);

  protected readonly flow = injectFormFlow(
    'seller-success/academy/book-a-coaching-call',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a coaching call',
      description: 'Talk with somebody who has sold a lot.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-coaching-call', this.flow.answers()),
    );
  }
}
