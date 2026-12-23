import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';
import { STEPS } from '../adjust-a-premium-steps';

/** When new facts change the risk. */
@Component({
  selector: 'insurance-adjust-a-premium-page',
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
  templateUrl: './adjust-a-premium-page.html',
})
export class AdjustAPremiumPage {
  private readonly store = inject(QuotesStore);

  protected readonly flow = injectFormFlow(
    'insurance/quotes/adjust-a-premium',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a premium',
      description: 'When new facts change the risk.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adjust-a-premium', this.flow.answers()),
    );
  }
}
