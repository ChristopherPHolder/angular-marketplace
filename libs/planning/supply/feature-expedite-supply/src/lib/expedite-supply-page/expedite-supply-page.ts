import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplyStore } from '@marketplace/planning/supply/data-access';
import { STEPS } from '../expedite-supply-steps';

/** Push an order that will arrive too late. */
@Component({
  selector: 'planning-expedite-supply-page',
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
  templateUrl: './expedite-supply-page.html',
})
export class ExpediteSupplyPage {
  private readonly store = inject(SupplyStore);

  protected readonly flow = injectFormFlow(
    'planning/supply/expedite-supply',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Expedite supply',
      description: 'Push an order that will arrive too late.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('expedite-supply', this.flow.answers()),
    );
  }
}
