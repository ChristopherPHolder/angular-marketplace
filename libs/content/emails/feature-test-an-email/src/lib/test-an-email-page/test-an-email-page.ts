import { Component, inject } from '@angular/core';
import { EmailsStore } from '@marketplace/content/emails/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../test-an-email-steps';

/** Send it to yourself first. Mistakes are cheaper there. */
@Component({
  selector: 'content-test-an-email-page',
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
  templateUrl: './test-an-email-page.html',
})
export class TestAnEmailPage {
  private readonly store = inject(EmailsStore);

  protected readonly flow = injectFormFlow(
    'content/emails/test-an-email',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Test an email',
      description: 'Send it to yourself first. Mistakes are cheaper there.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('test-an-email', this.flow.answers()),
    );
  }
}
