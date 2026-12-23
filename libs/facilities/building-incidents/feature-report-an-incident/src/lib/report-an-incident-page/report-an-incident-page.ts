import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { BuildingIncidentsStore } from '@marketplace/facilities/building-incidents/data-access';
import { incidentDraftFrom } from '../incident-draft';
import { STEPS } from '../report-an-incident-steps';

/** Say what happened while the details are clear. */
@Component({
  selector: 'facilities-report-an-incident-page',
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
  templateUrl: './report-an-incident-page.html',
})
export class ReportAnIncidentPage {
  private readonly store = inject(BuildingIncidentsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'facilities/building-incidents/report-an-incident',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Report an incident',
      description: 'Say what happened while the details are clear.',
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
