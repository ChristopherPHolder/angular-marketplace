import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { NonconformitiesStore } from '@marketplace/quality/nonconformities/data-access';
import { incidentDraftFrom } from '../incident-draft';
import { STEPS } from '../report-a-nonconformity-steps';

/** Say what does not match, and set the goods aside. */
@Component({
  selector: 'quality-report-a-nonconformity-page',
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
  templateUrl: './report-a-nonconformity-page.html',
})
export class ReportANonconformityPage {
  private readonly store = inject(NonconformitiesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'quality/nonconformities/report-a-nonconformity',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Report a nonconformity',
      description: 'Say what does not match, and set the goods aside.',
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
