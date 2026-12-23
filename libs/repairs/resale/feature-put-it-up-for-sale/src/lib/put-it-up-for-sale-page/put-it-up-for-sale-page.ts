import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ResaleStore } from '@marketplace/repairs/resale/data-access';
import { STEPS } from '../put-it-up-for-sale-steps';

/** A title, a price and the grade it got. */
@Component({
  selector: 'repairs-put-it-up-for-sale-page',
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
  templateUrl: './put-it-up-for-sale-page.html',
})
export class PutItUpForSalePage {
  private readonly store = inject(ResaleStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'repairs/resale/put-it-up-for-sale',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Put it up for sale',
      description: 'A title, a price and the grade it got.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'put-it-up-for-sale',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
