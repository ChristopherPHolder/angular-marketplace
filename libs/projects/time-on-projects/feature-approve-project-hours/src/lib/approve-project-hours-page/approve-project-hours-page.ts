import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import { STEPS } from '../approve-project-hours-steps';

/** Check a week of entries before it is billed. */
@Component({
  selector: 'projects-approve-project-hours-page',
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
  templateUrl: './approve-project-hours-page.html',
})
export class ApproveProjectHoursPage {
  private readonly store = inject(TimeOnProjectsStore);

  protected readonly flow = injectFormFlow(
    'projects/time-on-projects/approve-project-hours',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve project hours',
      description: 'Check a week of entries before it is billed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-project-hours', this.flow.answers()),
    );
  }
}
