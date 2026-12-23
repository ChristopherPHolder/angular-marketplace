import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { QuotesOnSiteStore } from '@marketplace/field-service/quotes-on-site/data-access';
import { STEPS } from '../collect-a-signature-steps';

/** The customer agrees to the price on the spot. */
@Component({
  selector: 'field-service-collect-a-signature-page',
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
  templateUrl: './collect-a-signature-page.html',
})
export class CollectASignaturePage {
  private readonly store = inject(QuotesOnSiteStore);

  protected readonly flow = injectFormFlow(
    'field-service/quotes-on-site/collect-a-signature',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Collect a signature',
      description: 'The customer agrees to the price on the spot.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('collect-a-signature', this.flow.answers()),
    );
  }
}
