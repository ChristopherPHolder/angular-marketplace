import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SyncJobsStore } from '@marketplace/integrations/sync-jobs/data-access';
import { STEPS } from '../schedule-a-sync-steps';

/** Choose what moves and how often. */
@Component({
  selector: 'integrations-schedule-a-sync-page',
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
  templateUrl: './schedule-a-sync-page.html',
})
export class ScheduleASyncPage {
  private readonly store = inject(SyncJobsStore);

  protected readonly flow = injectFormFlow(
    'integrations/sync-jobs/schedule-a-sync',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a sync',
      description: 'Choose what moves and how often.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-sync', this.flow.answers()),
    );
  }
}
