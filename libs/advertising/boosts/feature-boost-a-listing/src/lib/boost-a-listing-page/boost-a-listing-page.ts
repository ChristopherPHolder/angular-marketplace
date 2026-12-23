import { Component, inject, input } from '@angular/core';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../boost-a-listing-steps';

/** Moves your listing to the top of matching searches. */
@Component({
  selector: 'advertising-boost-a-listing-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './boost-a-listing-page.html',
})
export class BoostAListingPage {
  private readonly store = inject(BoostsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'advertising/boosts/boost-a-listing',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Boost a listing',
      description: 'Moves your listing to the top of matching searches.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('boost-a-listing', this.flow.answers(), this.listingId()),
    );
  }
}
