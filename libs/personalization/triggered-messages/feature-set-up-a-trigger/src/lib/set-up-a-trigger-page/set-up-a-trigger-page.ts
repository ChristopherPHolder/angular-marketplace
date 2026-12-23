import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import { STEPS } from '../set-up-a-trigger-steps';

/** When this happens, send that. */
@Component({
  selector: 'personalization-set-up-a-trigger-page',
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
  templateUrl: './set-up-a-trigger-page.html',
})
export class SetUpATriggerPage {
  private readonly store = inject(TriggeredMessagesStore);

  protected readonly flow = injectFormFlow(
    'personalization/triggered-messages/set-up-a-trigger',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a trigger',
      description: 'When this happens, send that.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-up-a-trigger', this.flow.answers()),
    );
  }
}
