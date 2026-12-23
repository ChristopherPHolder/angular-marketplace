import { Component, inject, input } from '@angular/core';
import { VerificationStore } from '@marketplace/account/verification/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../identity-check-steps';

/**
 * It shows others that you are who you say you are. Nobody else sees your
 * papers.
 */
@Component({
  selector: 'account-identity-check-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './identity-check-page.html',
})
export class IdentityCheckPage {
  private readonly store = inject(VerificationStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'account/verification/identity-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Identity check',
      description:
        'It shows others that you are who you say you are. Nobody else sees your papers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('identity-check', this.flow.answers(), this.userId()),
    );
  }
}
