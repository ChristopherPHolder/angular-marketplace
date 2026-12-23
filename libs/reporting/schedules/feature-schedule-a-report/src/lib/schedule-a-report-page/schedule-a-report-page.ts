import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SchedulesStore } from '@marketplace/reporting/schedules/data-access';
import { STEPS } from '../schedule-a-report-steps';

/** Choose when it should land in the inbox. */
@Component({
  selector: 'reporting-schedule-a-report-page',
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
  templateUrl: './schedule-a-report-page.html',
})
export class ScheduleAReportPage {
  private readonly store = inject(SchedulesStore);

  protected readonly flow = injectFormFlow(
    'reporting/schedules/schedule-a-report',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a report',
      description: 'Choose when it should land in the inbox.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-report', this.flow.answers()),
    );
  }
}
