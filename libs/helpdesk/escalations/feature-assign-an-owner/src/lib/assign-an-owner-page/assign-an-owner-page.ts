import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EscalationsStore } from '@marketplace/helpdesk/escalations/data-access';
import { STEPS } from '../assign-an-owner-steps';

/** Every raised ticket needs one name. */
@Component({
  selector: 'helpdesk-assign-an-owner-page',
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
  templateUrl: './assign-an-owner-page.html',
})
export class AssignAnOwnerPage {
  private readonly store = inject(EscalationsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/escalations/assign-an-owner',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign an owner',
      description: 'Every raised ticket needs one name.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-an-owner', this.flow.answers(), this.caseId()),
    );
  }
}
