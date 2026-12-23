import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SeatingStore } from '@marketplace/product/seating/data-access';
import { STEPS } from '../choose-your-places-steps';

/** Say how many and where, and we find places next to each other. */
@Component({
  selector: 'product-choose-your-places-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './choose-your-places-page.html',
})
export class ChooseYourPlacesPage {
  private readonly store = inject(SeatingStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'product/seating/choose-your-places',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Choose your places',
      description:
        'Say how many and where, and we find places next to each other.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'choose-your-places',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
