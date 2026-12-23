import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FilesStore } from '@marketplace/integrations/files/data-access';
import { STEPS } from '../schedule-a-file-drop-steps';

/** We fetch or place a file at a fixed time. */
@Component({
  selector: 'integrations-schedule-a-file-drop-page',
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
  templateUrl: './schedule-a-file-drop-page.html',
})
export class ScheduleAFileDropPage {
  private readonly store = inject(FilesStore);

  protected readonly flow = injectFormFlow(
    'integrations/files/schedule-a-file-drop',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a file drop',
      description: 'We fetch or place a file at a fixed time.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-file-drop', this.flow.answers()),
    );
  }
}
