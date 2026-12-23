import { Component, inject } from '@angular/core';
import { SchedulesStore } from '@marketplace/automation/schedules/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../schedule-editor-steps';

/** Pick the workflow and the times it should run. */
@Component({
  selector: 'automation-schedule-editor-page',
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
  templateUrl: './schedule-editor-page.html',
})
export class ScheduleEditorPage {
  private readonly store = inject(SchedulesStore);

  protected readonly flow = injectFormFlow(
    'automation/schedules/schedule-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule editor',
      description: 'Pick the workflow and the times it should run.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-editor', this.flow.answers()),
    );
  }
}
