import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplyStore } from '@marketplace/planning/supply/data-access';
import { STEPS } from '../propose-purchases-steps';

/** Let the forecast suggest what to buy. */
@Component({
  selector: 'planning-propose-purchases-page',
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
  templateUrl: './propose-purchases-page.html',
})
export class ProposePurchasesPage {
  private readonly store = inject(SupplyStore);

  protected readonly flow = injectFormFlow(
    'planning/supply/propose-purchases',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Propose purchases',
      description: 'Let the forecast suggest what to buy.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('propose-purchases', this.flow.answers()),
    );
  }
}
