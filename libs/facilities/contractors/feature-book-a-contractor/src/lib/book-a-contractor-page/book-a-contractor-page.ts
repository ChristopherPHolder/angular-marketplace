import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ContractorsStore } from '@marketplace/facilities/contractors/data-access';
import { STEPS } from '../book-a-contractor-steps';

/** Ask a firm to come for a job. */
@Component({
  selector: 'facilities-book-a-contractor-page',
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
  templateUrl: './book-a-contractor-page.html',
})
export class BookAContractorPage {
  private readonly store = inject(ContractorsStore);

  protected readonly flow = injectFormFlow(
    'facilities/contractors/book-a-contractor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a contractor',
      description: 'Ask a firm to come for a job.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-contractor', this.flow.answers()),
    );
  }
}
