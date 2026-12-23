import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PremiumsStore } from '@marketplace/insurance/premiums/data-access';
import { STEPS } from '../charge-a-premium-steps';

/** Collect what a change or a late start left open. */
@Component({
  selector: 'insurance-charge-a-premium-page',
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
  templateUrl: './charge-a-premium-page.html',
})
export class ChargeAPremiumPage {
  private readonly store = inject(PremiumsStore);

  protected readonly flow = injectFormFlow(
    'insurance/premiums/charge-a-premium',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Charge a premium',
      description: 'Collect what a change or a late start left open.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('charge-a-premium', this.flow.answers()),
    );
  }
}
