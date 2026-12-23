import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PriceTagsStore } from '@marketplace/stores/price-tags/data-access';
import { STEPS } from '../print-price-tags-steps';

/** Print only what changed, unless a shelf has lost its labels. */
@Component({
  selector: 'stores-print-price-tags-page',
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
  templateUrl: './print-price-tags-page.html',
})
export class PrintPriceTagsPage {
  private readonly store = inject(PriceTagsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'stores/price-tags/print-price-tags',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Print price tags',
      description:
        'Print only what changed, unless a shelf has lost its labels.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'print-price-tags',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
