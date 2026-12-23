import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccessRequestsStore } from '@marketplace/identity/access-requests/data-access';
import { STEPS } from '../ask-for-access-steps';

/** Say what you need and for how long. */
@Component({
  selector: 'identity-ask-for-access-page',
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
  templateUrl: './ask-for-access-page.html',
})
export class AskForAccessPage {
  private readonly store = inject(AccessRequestsStore);

  protected readonly flow = injectFormFlow(
    'identity/access-requests/ask-for-access',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask for access',
      description: 'Say what you need and for how long.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-for-access', this.flow.answers()),
    );
  }
}
