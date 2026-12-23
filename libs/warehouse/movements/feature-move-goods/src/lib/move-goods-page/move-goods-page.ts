import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MovementsStore } from '@marketplace/warehouse/movements/data-access';
import { STEPS } from '../move-goods-steps';

/** Scan the place you take from, then the place you put to. */
@Component({
  selector: 'warehouse-move-goods-page',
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
  templateUrl: './move-goods-page.html',
})
export class MoveGoodsPage {
  private readonly store = inject(MovementsStore);

  protected readonly flow = injectFormFlow(
    'warehouse/movements/move-goods',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move goods',
      description: 'Scan the place you take from, then the place you put to.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-goods', this.flow.answers()),
    );
  }
}
