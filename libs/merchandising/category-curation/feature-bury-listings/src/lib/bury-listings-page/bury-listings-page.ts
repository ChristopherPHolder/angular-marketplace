import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CategoryCurationStore } from '@marketplace/merchandising/category-curation/data-access';
import { STEPS } from '../bury-listings-steps';

/** Push weak offers to the end without taking them off the market. */
@Component({
  selector: 'merchandising-bury-listings-page',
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
  templateUrl: './bury-listings-page.html',
})
export class BuryListingsPage {
  private readonly store = inject(CategoryCurationStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/category-curation/bury-listings',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Bury listings',
      description:
        'Push weak offers to the end without taking them off the market.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('bury-listings', this.flow.answers(), this.listingId()),
    );
  }
}
