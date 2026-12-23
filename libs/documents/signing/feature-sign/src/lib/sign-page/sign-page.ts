import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SigningStore } from '@marketplace/documents/signing/data-access';
import { STEPS } from '../sign-steps';

/** Read it, then sign with your name. */
@Component({
  selector: 'documents-sign-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './sign-page.html',
})
export class SignPage {
  private readonly store = inject(SigningStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow('documents/signing/sign', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Sign',
      description: 'Read it, then sign with your name.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('sign', this.flow.answers(), this.userId()),
    );
  }
}
