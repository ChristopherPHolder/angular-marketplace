import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { PlanningStore } from '@marketplace/live/planning/data-access';
import { liveShowDraftFrom } from '../live-show-draft';
import { STEPS } from '../plan-a-show-steps';

/** The title, the time and what you will sell. */
@Component({
  selector: 'live-plan-a-show-page',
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
  templateUrl: './plan-a-show-page.html',
})
export class PlanAShowPage {
  private readonly store = inject(PlanningStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow('live/planning/plan-a-show', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Plan a show',
      description: 'The title, the time and what you will sell.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = liveShowDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.add(draft));
  }
}
