import { Component, inject } from '@angular/core';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../update-costs-steps';

/** Change what a product costs you. */
@Component({
  selector: 'contract-pricing-update-costs-page',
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
  templateUrl: './update-costs-page.html',
})
export class UpdateCostsPage {
  private readonly store = inject(CostInputsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/cost-inputs/update-costs',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Update costs',
      description: 'Change what a product costs you.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('update-costs', this.flow.answers()),
    );
  }
}
