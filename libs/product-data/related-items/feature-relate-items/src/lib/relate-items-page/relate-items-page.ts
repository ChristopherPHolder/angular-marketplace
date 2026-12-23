import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RelatedItemsStore } from '@marketplace/product-data/related-items/data-access';
import { STEPS } from '../relate-items-steps';

/** Only relate what really helps the buyer. */
@Component({
  selector: 'product-data-relate-items-page',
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
  templateUrl: './relate-items-page.html',
})
export class RelateItemsPage {
  private readonly store = inject(RelatedItemsStore);

  protected readonly flow = injectFormFlow(
    'product-data/related-items/relate-items',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Relate items',
      description: 'Only relate what really helps the buyer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('relate-items', this.flow.answers()),
    );
  }
}
