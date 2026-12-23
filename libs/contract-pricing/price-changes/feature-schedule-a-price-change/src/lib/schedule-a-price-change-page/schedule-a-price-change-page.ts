import { Component, inject } from '@angular/core';
import { PriceChangesStore } from '@marketplace/contract-pricing/price-changes/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../schedule-a-price-change-steps';

/** Raise or lower prices on a chosen day. */
@Component({
  selector: 'contract-pricing-schedule-a-price-change-page',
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
  templateUrl: './schedule-a-price-change-page.html',
})
export class ScheduleAPriceChangePage {
  private readonly store = inject(PriceChangesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/price-changes/schedule-a-price-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a price change',
      description: 'Raise or lower prices on a chosen day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-price-change', this.flow.answers()),
    );
  }
}
