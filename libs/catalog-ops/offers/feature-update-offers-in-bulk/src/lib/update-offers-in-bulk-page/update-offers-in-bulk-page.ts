import { Component, inject, input } from '@angular/core';
import { OffersStore } from '@marketplace/catalog-ops/offers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../update-offers-in-bulk-steps';

/** Change prices or stock for many offers. */
@Component({
  selector: 'catalog-ops-update-offers-in-bulk-page',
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
  templateUrl: './update-offers-in-bulk-page.html',
})
export class UpdateOffersInBulkPage {
  private readonly store = inject(OffersStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'catalog-ops/offers/update-offers-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Update offers in bulk',
      description: 'Change prices or stock for many offers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'update-offers-in-bulk',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
