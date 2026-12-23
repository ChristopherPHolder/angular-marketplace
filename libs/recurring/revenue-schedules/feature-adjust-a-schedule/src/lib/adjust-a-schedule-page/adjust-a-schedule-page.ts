import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';
import { STEPS } from '../adjust-a-schedule-steps';

/** Change how the rest is spread. */
@Component({
  selector: 'recurring-adjust-a-schedule-page',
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
  templateUrl: './adjust-a-schedule-page.html',
})
export class AdjustASchedulePage {
  private readonly store = inject(RevenueSchedulesStore);

  protected readonly flow = injectFormFlow(
    'recurring/revenue-schedules/adjust-a-schedule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a schedule',
      description: 'Change how the rest is spread.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adjust-a-schedule', this.flow.answers()),
    );
  }
}
