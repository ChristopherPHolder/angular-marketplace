import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/seller-success/home/data-access';
import { STEPS } from '../ask-for-help-with-a-task-steps';

/** Stuck? Tell us where. */
@Component({
  selector: 'seller-success-ask-for-help-with-a-task-page',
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
  templateUrl: './ask-for-help-with-a-task-page.html',
})
export class AskForHelpWithATaskPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'seller-success/home/ask-for-help-with-a-task',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask for help with a task',
      description: 'Stuck? Tell us where.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-for-help-with-a-task', this.flow.answers()),
    );
  }
}
