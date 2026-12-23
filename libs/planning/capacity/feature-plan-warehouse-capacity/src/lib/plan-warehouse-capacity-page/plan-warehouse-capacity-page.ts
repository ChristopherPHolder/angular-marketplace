import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';
import { STEPS } from '../plan-warehouse-capacity-steps';

/** Say what a site can take in the coming months. */
@Component({
  selector: 'planning-plan-warehouse-capacity-page',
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
  templateUrl: './plan-warehouse-capacity-page.html',
})
export class PlanWarehouseCapacityPage {
  private readonly store = inject(CapacityStore);

  protected readonly flow = injectFormFlow(
    'planning/capacity/plan-warehouse-capacity',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan warehouse capacity',
      description: 'Say what a site can take in the coming months.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-warehouse-capacity', this.flow.answers()),
    );
  }
}
