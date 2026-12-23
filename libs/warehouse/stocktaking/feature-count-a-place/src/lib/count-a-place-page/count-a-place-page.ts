import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StocktakingStore } from '@marketplace/warehouse/stocktaking/data-access';
import { STEPS } from '../count-a-place-steps';

/** Count without looking at what the system says. */
@Component({
  selector: 'warehouse-count-a-place-page',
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
  templateUrl: './count-a-place-page.html',
})
export class CountAPlacePage {
  private readonly store = inject(StocktakingStore);

  protected readonly flow = injectFormFlow(
    'warehouse/stocktaking/count-a-place',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Count a place',
      description: 'Count without looking at what the system says.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('count-a-place', this.flow.answers()),
    );
  }
}
