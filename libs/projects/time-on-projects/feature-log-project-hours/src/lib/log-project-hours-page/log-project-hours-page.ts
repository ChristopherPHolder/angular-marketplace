import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import { STEPS } from '../log-project-hours-steps';
import { timeEntryDraftFrom } from '../time-entry-draft';

/** Note your time while you still remember it. */
@Component({
  selector: 'projects-log-project-hours-page',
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
  templateUrl: './log-project-hours-page.html',
})
export class LogProjectHoursPage {
  private readonly store = inject(TimeOnProjectsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'projects/time-on-projects/log-project-hours',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Log project hours',
      description: 'Note your time while you still remember it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = timeEntryDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
