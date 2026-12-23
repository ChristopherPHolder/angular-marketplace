import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EscalationsStore } from '@marketplace/helpdesk/escalations/data-access';
import { STEPS } from '../escalate-a-ticket-steps';

/** Hand a ticket to somebody with more say. */
@Component({
  selector: 'helpdesk-escalate-a-ticket-page',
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
  templateUrl: './escalate-a-ticket-page.html',
})
export class EscalateATicketPage {
  private readonly store = inject(EscalationsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/escalations/escalate-a-ticket',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Escalate a ticket',
      description: 'Hand a ticket to somebody with more say.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('escalate-a-ticket', this.flow.answers(), this.caseId()),
    );
  }
}
