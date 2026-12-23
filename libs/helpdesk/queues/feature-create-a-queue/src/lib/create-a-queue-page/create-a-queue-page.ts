import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';
import { STEPS } from '../create-a-queue-steps';

/** Give a topic its own line and its own people. */
@Component({
  selector: 'helpdesk-create-a-queue-page',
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
  templateUrl: './create-a-queue-page.html',
})
export class CreateAQueuePage {
  private readonly store = inject(QueuesStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/queues/create-a-queue',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a queue',
      description: 'Give a topic its own line and its own people.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-queue', this.flow.answers(), this.caseId()),
    );
  }
}
