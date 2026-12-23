import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';
import { STEPS } from '../submit-a-legal-notice-steps';

/** Tell us what you believe is illegal, and why. */
@Component({
  selector: 'trust-safety-submit-a-legal-notice-page',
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
  templateUrl: './submit-a-legal-notice-page.html',
})
export class SubmitALegalNoticePage {
  private readonly store = inject(NoticesStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/notices/submit-a-legal-notice',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit a legal notice',
      description: 'Tell us what you believe is illegal, and why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('submit-a-legal-notice', this.flow.answers()),
    );
  }
}
