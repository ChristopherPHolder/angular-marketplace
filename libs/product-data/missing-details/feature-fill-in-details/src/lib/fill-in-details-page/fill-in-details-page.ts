import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MissingDetailsStore } from '@marketplace/product-data/missing-details/data-access';
import { STEPS } from '../fill-in-details-steps';

/** Fill in what you know. Leave the rest for the next person. */
@Component({
  selector: 'product-data-fill-in-details-page',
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
  templateUrl: './fill-in-details-page.html',
})
export class FillInDetailsPage {
  private readonly store = inject(MissingDetailsStore);

  protected readonly flow = injectFormFlow(
    'product-data/missing-details/fill-in-details',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Fill in details',
      description: 'Fill in what you know. Leave the rest for the next person.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('fill-in-details', this.flow.answers()),
    );
  }
}
