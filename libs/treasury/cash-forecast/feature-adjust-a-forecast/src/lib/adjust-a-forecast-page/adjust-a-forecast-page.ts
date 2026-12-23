import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CashForecastStore } from '@marketplace/treasury/cash-forecast/data-access';
import { STEPS } from '../adjust-a-forecast-steps';

/** Correct a week when you know better. */
@Component({
  selector: 'treasury-adjust-a-forecast-page',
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
  templateUrl: './adjust-a-forecast-page.html',
})
export class AdjustAForecastPage {
  private readonly store = inject(CashForecastStore);

  protected readonly flow = injectFormFlow(
    'treasury/cash-forecast/adjust-a-forecast',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a forecast',
      description: 'Correct a week when you know better.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adjust-a-forecast', this.flow.answers()),
    );
  }
}
