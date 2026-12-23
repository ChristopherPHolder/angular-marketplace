import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/helpdesk/home/data-access';
import { STEPS } from '../change-tickets-in-bulk-steps';

/** Move many tickets at once after an outage or a campaign. */
@Component({
  selector: 'helpdesk-change-tickets-in-bulk-page',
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
  templateUrl: './change-tickets-in-bulk-page.html',
})
export class ChangeTicketsInBulkPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/home/change-tickets-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change tickets in bulk',
      description: 'Move many tickets at once after an outage or a campaign.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'change-tickets-in-bulk',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
