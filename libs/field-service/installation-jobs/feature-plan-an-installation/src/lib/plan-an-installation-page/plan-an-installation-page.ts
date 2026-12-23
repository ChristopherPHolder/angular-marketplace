import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { InstallationJobsStore } from '@marketplace/field-service/installation-jobs/data-access';
import { STEPS } from '../plan-an-installation-steps';
import { taskDraftFrom } from '../task-draft';

/** List the work and the date. */
@Component({
  selector: 'field-service-plan-an-installation-page',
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
  templateUrl: './plan-an-installation-page.html',
})
export class PlanAnInstallationPage {
  private readonly store = inject(InstallationJobsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'field-service/installation-jobs/plan-an-installation',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan an installation',
      description: 'List the work and the date.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = taskDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
