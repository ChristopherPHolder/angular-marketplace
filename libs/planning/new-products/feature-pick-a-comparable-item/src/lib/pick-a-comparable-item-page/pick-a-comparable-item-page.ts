import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NewProductsStore } from '@marketplace/planning/new-products/data-access';
import { STEPS } from '../pick-a-comparable-item-steps';

/** Choose the older item whose history fits best. */
@Component({
  selector: 'planning-pick-a-comparable-item-page',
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
  templateUrl: './pick-a-comparable-item-page.html',
})
export class PickAComparableItemPage {
  private readonly store = inject(NewProductsStore);

  protected readonly flow = injectFormFlow(
    'planning/new-products/pick-a-comparable-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pick a comparable item',
      description: 'Choose the older item whose history fits best.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pick-a-comparable-item', this.flow.answers()),
    );
  }
}
