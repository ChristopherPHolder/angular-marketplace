import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';
import { STEPS } from '../request-sellers-for-a-gap-steps';

/** Ask for sellers where buyers leave empty-handed. */
@Component({
  selector: 'seller-relations-request-sellers-for-a-gap-page',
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
  templateUrl: './request-sellers-for-a-gap-page.html',
})
export class RequestSellersForAGapPage {
  private readonly store = inject(AssortmentGapsStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/assortment-gaps/request-sellers-for-a-gap',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request sellers for a gap',
      description: 'Ask for sellers where buyers leave empty-handed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-sellers-for-a-gap', this.flow.answers()),
    );
  }
}
