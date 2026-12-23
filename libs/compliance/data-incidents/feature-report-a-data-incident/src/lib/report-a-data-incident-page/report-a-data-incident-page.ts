import { Component, inject, signal } from '@angular/core';
import { DataIncidentsStore } from '@marketplace/compliance/data-incidents/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { caseDraftFrom } from '../case-draft';
import { STEPS } from '../report-a-data-incident-steps';

/** Say what happened, even if you are not sure yet. */
@Component({
  selector: 'compliance-report-a-data-incident-page',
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
  templateUrl: './report-a-data-incident-page.html',
})
export class ReportADataIncidentPage {
  private readonly store = inject(DataIncidentsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'compliance/data-incidents/report-a-data-incident',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Report a data incident',
      description: 'Say what happened, even if you are not sure yet.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = caseDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.open(draft);
      this.createdId.set(id);
    });
  }
}
