import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/facilities/home/data-access';
import { STEPS } from '../assign-work-orders-steps';

/** Hand several jobs to somebody at once. */
@Component({
  selector: 'facilities-assign-work-orders-page',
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
  templateUrl: './assign-work-orders-page.html',
})
export class AssignWorkOrdersPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'facilities/home/assign-work-orders',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign work orders',
      description: 'Hand several jobs to somebody at once.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-work-orders', this.flow.answers()),
    );
  }
}
