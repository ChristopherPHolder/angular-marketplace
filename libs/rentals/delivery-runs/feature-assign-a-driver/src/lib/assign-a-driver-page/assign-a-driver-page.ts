import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import { STEPS } from '../assign-a-driver-steps';

/** Give a run to somebody who is free and may drive the van. */
@Component({
  selector: 'rentals-assign-a-driver-page',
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
  templateUrl: './assign-a-driver-page.html',
})
export class AssignADriverPage {
  private readonly store = inject(DeliveryRunsStore);

  protected readonly flow = injectFormFlow(
    'rentals/delivery-runs/assign-a-driver',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a driver',
      description: 'Give a run to somebody who is free and may drive the van.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-a-driver', this.flow.answers()),
    );
  }
}
