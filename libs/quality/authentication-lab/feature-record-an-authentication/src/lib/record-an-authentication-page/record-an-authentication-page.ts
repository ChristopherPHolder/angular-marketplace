import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AuthenticationLabStore } from '@marketplace/quality/authentication-lab/data-access';
import { STEPS } from '../record-an-authentication-steps';

/** Say whether the piece is real, and how you know. */
@Component({
  selector: 'quality-record-an-authentication-page',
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
  templateUrl: './record-an-authentication-page.html',
})
export class RecordAnAuthenticationPage {
  private readonly store = inject(AuthenticationLabStore);

  protected readonly flow = injectFormFlow(
    'quality/authentication-lab/record-an-authentication',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record an authentication',
      description: 'Say whether the piece is real, and how you know.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-an-authentication', this.flow.answers()),
    );
  }
}
