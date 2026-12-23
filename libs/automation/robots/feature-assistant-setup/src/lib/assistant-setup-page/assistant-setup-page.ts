import { Component, inject } from '@angular/core';
import { RobotsStore } from '@marketplace/automation/robots/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../assistant-setup-steps';

/** What it may do on its own, and when it asks you. */
@Component({
  selector: 'automation-assistant-setup-page',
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
  templateUrl: './assistant-setup-page.html',
})
export class AssistantSetupPage {
  private readonly store = inject(RobotsStore);

  protected readonly flow = injectFormFlow(
    'automation/robots/assistant-setup',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assistant setup',
      description: 'What it may do on its own, and when it asks you.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assistant-setup', this.flow.answers()),
    );
  }
}
