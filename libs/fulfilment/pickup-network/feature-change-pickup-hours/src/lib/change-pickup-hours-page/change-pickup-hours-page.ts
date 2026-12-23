import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';
import { STEPS } from '../change-pickup-hours-steps';

/** Holidays and new habits. */
@Component({
  selector: 'fulfilment-change-pickup-hours-page',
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
  templateUrl: './change-pickup-hours-page.html',
})
export class ChangePickupHoursPage {
  private readonly store = inject(PickupNetworkStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/pickup-network/change-pickup-hours',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change pickup hours',
      description: 'Holidays and new habits.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('change-pickup-hours', this.flow.answers()),
    );
  }
}
