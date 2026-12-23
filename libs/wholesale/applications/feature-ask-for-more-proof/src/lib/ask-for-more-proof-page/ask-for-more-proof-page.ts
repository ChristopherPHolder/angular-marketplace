import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApplicationsStore } from '@marketplace/wholesale/applications/data-access';
import { STEPS } from '../ask-for-more-proof-steps';

/** Name exactly what is missing, so one reply is enough. */
@Component({
  selector: 'wholesale-ask-for-more-proof-page',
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
  templateUrl: './ask-for-more-proof-page.html',
})
export class AskForMoreProofPage {
  private readonly store = inject(ApplicationsStore);

  protected readonly flow = injectFormFlow(
    'wholesale/applications/ask-for-more-proof',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask for more proof',
      description: 'Name exactly what is missing, so one reply is enough.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-for-more-proof', this.flow.answers()),
    );
  }
}
