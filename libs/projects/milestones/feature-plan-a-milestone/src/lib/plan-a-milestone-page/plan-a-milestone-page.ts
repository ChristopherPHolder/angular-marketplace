import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { MilestonesStore } from '@marketplace/projects/milestones/data-access';
import { goalDraftFrom } from '../goal-draft';
import { STEPS } from '../plan-a-milestone-steps';

/** Name a date and what will be finished by it. */
@Component({
  selector: 'projects-plan-a-milestone-page',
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
  templateUrl: './plan-a-milestone-page.html',
})
export class PlanAMilestonePage {
  private readonly store = inject(MilestonesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'projects/milestones/plan-a-milestone',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a milestone',
      description: 'Name a date and what will be finished by it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = goalDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
