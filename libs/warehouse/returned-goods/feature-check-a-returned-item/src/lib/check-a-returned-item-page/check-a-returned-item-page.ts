import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReturnedGoodsStore } from '@marketplace/warehouse/returned-goods/data-access';
import { STEPS } from '../check-a-returned-item-steps';

/** Look at it before you decide where it goes. */
@Component({
  selector: 'warehouse-check-a-returned-item-page',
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
  templateUrl: './check-a-returned-item-page.html',
})
export class CheckAReturnedItemPage {
  private readonly store = inject(ReturnedGoodsStore);

  protected readonly flow = injectFormFlow(
    'warehouse/returned-goods/check-a-returned-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Check a returned item',
      description: 'Look at it before you decide where it goes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('check-a-returned-item', this.flow.answers()),
    );
  }
}
