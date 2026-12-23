import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ListingScreeningStore } from '@marketplace/trust-safety/listing-screening/data-access';
import { STEPS } from '../add-a-banned-term-steps';

/** Some words should never appear in a listing. */
@Component({
  selector: 'trust-safety-add-a-banned-term-page',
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
  templateUrl: './add-a-banned-term-page.html',
})
export class AddABannedTermPage {
  private readonly store = inject(ListingScreeningStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/listing-screening/add-a-banned-term',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a banned term',
      description: 'Some words should never appear in a listing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'add-a-banned-term',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
