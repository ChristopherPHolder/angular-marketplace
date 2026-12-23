import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DamageStore } from '@marketplace/rentals/damage/data-access';
import { STEPS } from '../charge-for-damage-steps';

/** Bill the renter for what insurance does not cover. */
@Component({
  selector: 'rentals-charge-for-damage-page',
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
  templateUrl: './charge-for-damage-page.html',
})
export class ChargeForDamagePage {
  private readonly store = inject(DamageStore);

  protected readonly flow = injectFormFlow(
    'rentals/damage/charge-for-damage',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Charge for damage',
      description: 'Bill the renter for what insurance does not cover.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('charge-for-damage', this.flow.answers()),
    );
  }
}
