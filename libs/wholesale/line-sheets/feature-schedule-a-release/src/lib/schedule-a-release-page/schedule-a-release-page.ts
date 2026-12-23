import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LineSheetsStore } from '@marketplace/wholesale/line-sheets/data-access';
import { STEPS } from '../schedule-a-release-steps';

/** A sheet goes out to all chosen dealers at the same moment. */
@Component({
  selector: 'wholesale-schedule-a-release-page',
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
  templateUrl: './schedule-a-release-page.html',
})
export class ScheduleAReleasePage {
  private readonly store = inject(LineSheetsStore);

  protected readonly flow = injectFormFlow(
    'wholesale/line-sheets/schedule-a-release',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a release',
      description: 'A sheet goes out to all chosen dealers at the same moment.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-release', this.flow.answers()),
    );
  }
}
