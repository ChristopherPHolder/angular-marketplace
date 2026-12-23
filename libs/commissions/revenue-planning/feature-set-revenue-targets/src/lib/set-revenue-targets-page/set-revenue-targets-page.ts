import { Component, inject, signal } from '@angular/core';
import { RevenuePlanningStore } from '@marketplace/commissions/revenue-planning/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { goalDraftFrom } from '../goal-draft';
import { STEPS } from '../set-revenue-targets-steps';

/** A number, a date and somebody who owns it. */
@Component({
  selector: 'commissions-set-revenue-targets-page',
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
  templateUrl: './set-revenue-targets-page.html',
})
export class SetRevenueTargetsPage {
  private readonly store = inject(RevenuePlanningStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'commissions/revenue-planning/set-revenue-targets',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Set revenue targets',
      description: 'A number, a date and somebody who owns it.',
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
