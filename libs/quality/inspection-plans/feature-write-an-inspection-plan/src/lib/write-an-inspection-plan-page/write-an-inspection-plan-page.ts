import { Component, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import { planDraftFrom } from '../plan-draft';
import { STEPS } from '../write-an-inspection-plan-steps';

/** List the checks an inspector runs. */
@Component({
  selector: 'quality-write-an-inspection-plan-page',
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
  templateUrl: './write-an-inspection-plan-page.html',
})
export class WriteAnInspectionPlanPage {
  private readonly store = inject(InspectionPlansStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'quality/inspection-plans/write-an-inspection-plan',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Write an inspection plan',
      description: 'List the checks an inspector runs.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = planDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
