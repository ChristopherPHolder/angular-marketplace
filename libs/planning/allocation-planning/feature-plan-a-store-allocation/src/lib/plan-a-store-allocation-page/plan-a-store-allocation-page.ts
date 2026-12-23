import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AllocationPlanningStore } from '@marketplace/planning/allocation-planning/data-access';
import { STEPS } from '../plan-a-store-allocation-steps';

/** Split a delivery between shops. */
@Component({
  selector: 'planning-plan-a-store-allocation-page',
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
  templateUrl: './plan-a-store-allocation-page.html',
})
export class PlanAStoreAllocationPage {
  private readonly store = inject(AllocationPlanningStore);

  protected readonly flow = injectFormFlow(
    'planning/allocation-planning/plan-a-store-allocation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a store allocation',
      description: 'Split a delivery between shops.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-store-allocation', this.flow.answers()),
    );
  }
}
