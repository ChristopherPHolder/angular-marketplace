import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RemoteHelpStore } from '@marketplace/field-service/remote-help/data-access';
import { STEPS } from '../send-setup-instructions-steps';

/** Step by step, for the customer to follow. */
@Component({
  selector: 'field-service-send-setup-instructions-page',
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
  templateUrl: './send-setup-instructions-page.html',
})
export class SendSetupInstructionsPage {
  private readonly store = inject(RemoteHelpStore);

  protected readonly flow = injectFormFlow(
    'field-service/remote-help/send-setup-instructions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send setup instructions',
      description: 'Step by step, for the customer to follow.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-setup-instructions', this.flow.answers()),
    );
  }
}
