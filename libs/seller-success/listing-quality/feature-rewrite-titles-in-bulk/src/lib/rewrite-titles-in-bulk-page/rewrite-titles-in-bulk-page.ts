import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ListingQualityStore } from '@marketplace/seller-success/listing-quality/data-access';
import { STEPS } from '../rewrite-titles-in-bulk-steps';

/** Apply one pattern to many titles. */
@Component({
  selector: 'seller-success-rewrite-titles-in-bulk-page',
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
  templateUrl: './rewrite-titles-in-bulk-page.html',
})
export class RewriteTitlesInBulkPage {
  private readonly store = inject(ListingQualityStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-success/listing-quality/rewrite-titles-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rewrite titles in bulk',
      description: 'Apply one pattern to many titles.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'rewrite-titles-in-bulk',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
