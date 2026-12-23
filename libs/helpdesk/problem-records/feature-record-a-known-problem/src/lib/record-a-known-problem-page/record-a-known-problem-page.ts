import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ProblemRecordsStore } from '@marketplace/helpdesk/problem-records/data-access';
import { incidentDraftFrom } from '../incident-draft';
import { STEPS } from '../record-a-known-problem-steps';

/** Write it down once, so every agent answers the same. */
@Component({
  selector: 'helpdesk-record-a-known-problem-page',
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
  templateUrl: './record-a-known-problem-page.html',
})
export class RecordAKnownProblemPage {
  private readonly store = inject(ProblemRecordsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'helpdesk/problem-records/record-a-known-problem',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Record a known problem',
      description: 'Write it down once, so every agent answers the same.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = incidentDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
