import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import { STEPS } from '../plan-a-shift-steps';
import { shiftDraftFrom } from '../shift-draft';

/** Say what work, which team, and from when to when. */
@Component({
  selector: 'staff-plan-a-shift-page',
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
  templateUrl: './plan-a-shift-page.html',
})
export class PlanAShiftPage {
  private readonly store = inject(ShiftsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow('staff/shifts/plan-a-shift', STEPS);
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a shift',
      description: 'Say what work, which team, and from when to when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = shiftDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
