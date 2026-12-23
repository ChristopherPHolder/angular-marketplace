import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PurchaseListsStore } from '@marketplace/procurement/purchase-lists/data-access';
import { STEPS } from '../share-a-purchase-list-steps';

/** Let others order from your list without copying it. */
@Component({
  selector: 'procurement-share-a-purchase-list-page',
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
  templateUrl: './share-a-purchase-list-page.html',
})
export class ShareAPurchaseListPage {
  private readonly store = inject(PurchaseListsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/purchase-lists/share-a-purchase-list',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Share a purchase list',
      description: 'Let others order from your list without copying it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'share-a-purchase-list',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
