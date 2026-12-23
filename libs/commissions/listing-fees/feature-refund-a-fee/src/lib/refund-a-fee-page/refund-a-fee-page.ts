import { Component, inject, input } from '@angular/core';
import { ListingFeesStore } from '@marketplace/commissions/listing-fees/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../refund-a-fee-steps';

/** Give back a fee that should not have been charged. */
@Component({
  selector: 'commissions-refund-a-fee-page',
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
  templateUrl: './refund-a-fee-page.html',
})
export class RefundAFeePage {
  private readonly store = inject(ListingFeesStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'commissions/listing-fees/refund-a-fee',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Refund a fee',
      description: 'Give back a fee that should not have been charged.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('refund-a-fee', this.flow.answers(), this.listingId()),
    );
  }
}
