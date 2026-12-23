import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ItemGroupsStore } from '@marketplace/product-data/item-groups/data-access';
import { STEPS } from '../build-an-item-group-steps';

/** Group what people look for together. */
@Component({
  selector: 'product-data-build-an-item-group-page',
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
  templateUrl: './build-an-item-group-page.html',
})
export class BuildAnItemGroupPage {
  private readonly store = inject(ItemGroupsStore);

  protected readonly flow = injectFormFlow(
    'product-data/item-groups/build-an-item-group',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build an item group',
      description: 'Group what people look for together.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-an-item-group', this.flow.answers()),
    );
  }
}
