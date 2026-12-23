import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PurchaseListsStore } from '@marketplace/procurement/purchase-lists/data-access';
import { STEPS } from '../build-a-purchase-list-steps';

/** Collect the things your team orders most. */
@Component({
  selector: 'procurement-build-a-purchase-list-page',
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
  templateUrl: './build-a-purchase-list-page.html',
})
export class BuildAPurchaseListPage {
  private readonly store = inject(PurchaseListsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/purchase-lists/build-a-purchase-list',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build a purchase list',
      description: 'Collect the things your team orders most.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'build-a-purchase-list',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
