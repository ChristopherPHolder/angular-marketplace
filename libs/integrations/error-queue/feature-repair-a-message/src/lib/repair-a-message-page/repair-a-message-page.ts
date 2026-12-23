import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ErrorQueueStore } from '@marketplace/integrations/error-queue/data-access';
import { STEPS } from '../repair-a-message-steps';

/** Fix the data and let it through. */
@Component({
  selector: 'integrations-repair-a-message-page',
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
  templateUrl: './repair-a-message-page.html',
})
export class RepairAMessagePage {
  private readonly store = inject(ErrorQueueStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'integrations/error-queue/repair-a-message',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Repair a message',
      description: 'Fix the data and let it through.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('repair-a-message', this.flow.answers(), this.caseId()),
    );
  }
}
