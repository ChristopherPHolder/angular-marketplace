import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MeetingsStore } from '@marketplace/projects/meetings/data-access';
import { STEPS } from '../plan-a-meeting-steps';

/** Set an agenda before you invite anybody. */
@Component({
  selector: 'projects-plan-a-meeting-page',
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
  templateUrl: './plan-a-meeting-page.html',
})
export class PlanAMeetingPage {
  private readonly store = inject(MeetingsStore);

  protected readonly flow = injectFormFlow(
    'projects/meetings/plan-a-meeting',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a meeting',
      description: 'Set an agenda before you invite anybody.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-meeting', this.flow.answers()),
    );
  }
}
