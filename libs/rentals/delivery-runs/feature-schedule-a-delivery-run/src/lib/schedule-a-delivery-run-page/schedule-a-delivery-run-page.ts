import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import { routeDraftFrom } from '../route-draft';
import { STEPS } from '../schedule-a-delivery-run-steps';

/** Put deliveries and pickups on one trip. */
@Component({
  selector: 'rentals-schedule-a-delivery-run-page',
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
  templateUrl: './schedule-a-delivery-run-page.html',
})
export class ScheduleADeliveryRunPage {
  private readonly store = inject(DeliveryRunsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'rentals/delivery-runs/schedule-a-delivery-run',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Schedule a delivery run',
      description: 'Put deliveries and pickups on one trip.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = routeDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
