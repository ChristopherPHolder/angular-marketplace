import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';
import { STEPS } from '../quote-a-cover-steps';

/** A price before a promise. */
@Component({
  selector: 'insurance-quote-a-cover-page',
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
  templateUrl: './quote-a-cover-page.html',
})
export class QuoteACoverPage {
  private readonly store = inject(QuotesStore);

  protected readonly flow = injectFormFlow(
    'insurance/quotes/quote-a-cover',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Quote a cover',
      description: 'A price before a promise.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('quote-a-cover', this.flow.answers()),
    );
  }
}
