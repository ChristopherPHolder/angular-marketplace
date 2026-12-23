import { Component, inject } from '@angular/core';
import { TaxCollectionStore } from '@marketplace/commissions/tax-collection/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../set-a-tax-responsibility-steps';

/** Say when we, and not the seller, must collect. */
@Component({
  selector: 'commissions-set-a-tax-responsibility-page',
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
  templateUrl: './set-a-tax-responsibility-page.html',
})
export class SetATaxResponsibilityPage {
  private readonly store = inject(TaxCollectionStore);

  protected readonly flow = injectFormFlow(
    'commissions/tax-collection/set-a-tax-responsibility',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a tax responsibility',
      description: 'Say when we, and not the seller, must collect.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-tax-responsibility', this.flow.answers()),
    );
  }
}
