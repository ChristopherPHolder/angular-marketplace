import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import { STEPS } from '../add-seasonal-prices-steps';

/** Charge differently in the weeks when everybody wants the same thing. */
@Component({
  selector: 'rentals-add-seasonal-prices-page',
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
  templateUrl: './add-seasonal-prices-page.html',
})
export class AddSeasonalPricesPage {
  private readonly store = inject(RatePlansStore);

  protected readonly flow = injectFormFlow(
    'rentals/rate-plans/add-seasonal-prices',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add seasonal prices',
      description:
        'Charge differently in the weeks when everybody wants the same thing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-seasonal-prices', this.flow.answers()),
    );
  }
}
