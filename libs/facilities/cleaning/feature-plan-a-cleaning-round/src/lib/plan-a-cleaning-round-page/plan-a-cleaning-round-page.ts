import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { CleaningStore } from '@marketplace/facilities/cleaning/data-access';
import { STEPS } from '../plan-a-cleaning-round-steps';
import { taskDraftFrom } from '../task-draft';

/** List the rooms and when they are done. */
@Component({
  selector: 'facilities-plan-a-cleaning-round-page',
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
  templateUrl: './plan-a-cleaning-round-page.html',
})
export class PlanACleaningRoundPage {
  private readonly store = inject(CleaningStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'facilities/cleaning/plan-a-cleaning-round',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a cleaning round',
      description: 'List the rooms and when they are done.',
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
