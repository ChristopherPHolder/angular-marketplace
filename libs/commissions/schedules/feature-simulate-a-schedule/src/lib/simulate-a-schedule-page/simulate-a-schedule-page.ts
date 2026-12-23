import { Component, inject } from '@angular/core';
import { SchedulesStore } from '@marketplace/commissions/schedules/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../simulate-a-schedule-steps';

/** See what a new table would have earned. */
@Component({
  selector: 'commissions-simulate-a-schedule-page',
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
  templateUrl: './simulate-a-schedule-page.html',
})
export class SimulateASchedulePage {
  private readonly store = inject(SchedulesStore);

  protected readonly flow = injectFormFlow(
    'commissions/schedules/simulate-a-schedule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Simulate a schedule',
      description: 'See what a new table would have earned.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('simulate-a-schedule', this.flow.answers()),
    );
  }
}
