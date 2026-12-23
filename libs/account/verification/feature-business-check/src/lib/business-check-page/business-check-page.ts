import { Component, inject, input } from '@angular/core';
import { VerificationStore } from '@marketplace/account/verification/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../business-check-steps';

/** For those who sell as a company. */
@Component({
  selector: 'account-business-check-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './business-check-page.html',
})
export class BusinessCheckPage {
  private readonly store = inject(VerificationStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'account/verification/business-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Business check',
      description: 'For those who sell as a company.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('business-check', this.flow.answers(), this.userId()),
    );
  }
}
