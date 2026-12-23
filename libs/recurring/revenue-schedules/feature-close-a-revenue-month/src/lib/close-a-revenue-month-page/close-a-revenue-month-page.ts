import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';
import { STEPS } from '../close-a-revenue-month-steps';

/** Lock entries once they are checked. */
@Component({
  selector: 'recurring-close-a-revenue-month-page',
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
  templateUrl: './close-a-revenue-month-page.html',
})
export class CloseARevenueMonthPage {
  private readonly store = inject(RevenueSchedulesStore);

  protected readonly flow = injectFormFlow(
    'recurring/revenue-schedules/close-a-revenue-month',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Close a revenue month',
      description: 'Lock entries once they are checked.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('close-a-revenue-month', this.flow.answers()),
    );
  }
}
