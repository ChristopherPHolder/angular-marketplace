import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AllocationPlanningStore } from '@marketplace/planning/allocation-planning/data-access';
import { STEPS } from '../transfer-between-stores-steps';

/** Send goods from a shop with too much. */
@Component({
  selector: 'planning-transfer-between-stores-page',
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
  templateUrl: './transfer-between-stores-page.html',
})
export class TransferBetweenStoresPage {
  private readonly store = inject(AllocationPlanningStore);

  protected readonly flow = injectFormFlow(
    'planning/allocation-planning/transfer-between-stores',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Transfer between stores',
      description: 'Send goods from a shop with too much.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('transfer-between-stores', this.flow.answers()),
    );
  }
}
