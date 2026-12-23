import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CallsStore } from '@marketplace/helpdesk/calls/data-access';
import { STEPS } from '../schedule-a-callback-steps';

/** Promise a time, and keep it. */
@Component({
  selector: 'helpdesk-schedule-a-callback-page',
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
  templateUrl: './schedule-a-callback-page.html',
})
export class ScheduleACallbackPage {
  private readonly store = inject(CallsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/calls/schedule-a-callback',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a callback',
      description: 'Promise a time, and keep it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'schedule-a-callback',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
