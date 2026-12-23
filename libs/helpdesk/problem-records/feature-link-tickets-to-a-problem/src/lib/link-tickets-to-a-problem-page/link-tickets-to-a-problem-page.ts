import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProblemRecordsStore } from '@marketplace/helpdesk/problem-records/data-access';
import { STEPS } from '../link-tickets-to-a-problem-steps';

/** Tie tickets to their fault, and answer them together. */
@Component({
  selector: 'helpdesk-link-tickets-to-a-problem-page',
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
  templateUrl: './link-tickets-to-a-problem-page.html',
})
export class LinkTicketsToAProblemPage {
  private readonly store = inject(ProblemRecordsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/problem-records/link-tickets-to-a-problem',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Link tickets to a problem',
      description: 'Tie tickets to their fault, and answer them together.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'link-tickets-to-a-problem',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
