import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { AbsencesStore } from '@marketplace/staff/absences/data-access';
import { absenceDraftFrom } from '../absence-draft';
import { STEPS } from '../ask-for-time-off-steps';

/** Pick the days, and who stands in for you. */
@Component({
  selector: 'staff-ask-for-time-off-page',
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
  templateUrl: './ask-for-time-off-page.html',
})
export class AskForTimeOffPage {
  private readonly store = inject(AbsencesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'staff/absences/ask-for-time-off',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Ask for time off',
      description: 'Pick the days, and who stands in for you.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = absenceDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
