import { Component, inject } from '@angular/core';
import { RobotsStore } from '@marketplace/automation/robots/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../try-the-assistant-steps';

/** Write what a buyer might write, and see what it says. */
@Component({
  selector: 'automation-try-the-assistant-page',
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
  templateUrl: './try-the-assistant-page.html',
})
export class TryTheAssistantPage {
  private readonly store = inject(RobotsStore);

  protected readonly flow = injectFormFlow(
    'automation/robots/try-the-assistant',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Try the assistant',
      description: 'Write what a buyer might write, and see what it says.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('try-the-assistant', this.flow.answers()),
    );
  }
}
