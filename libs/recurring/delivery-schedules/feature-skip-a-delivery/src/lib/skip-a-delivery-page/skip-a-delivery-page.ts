import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DeliverySchedulesStore } from '@marketplace/recurring/delivery-schedules/data-access';
import { STEPS } from '../skip-a-delivery-steps';

/** Going away? Miss one delivery and carry on. */
@Component({
  selector: 'recurring-skip-a-delivery-page',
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
  templateUrl: './skip-a-delivery-page.html',
})
export class SkipADeliveryPage {
  private readonly store = inject(DeliverySchedulesStore);

  protected readonly flow = injectFormFlow(
    'recurring/delivery-schedules/skip-a-delivery',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Skip a delivery',
      description: 'Going away? Miss one delivery and carry on.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('skip-a-delivery', this.flow.answers()),
    );
  }
}
