import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SigningStore } from '@marketplace/documents/signing/data-access';
import { STEPS } from '../signing-order-steps';

/** Say who signs, and in which order. */
@Component({
  selector: 'documents-signing-order-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './signing-order-page.html',
})
export class SigningOrderPage {
  private readonly store = inject(SigningStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'documents/signing/signing-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Signing order',
      description: 'Say who signs, and in which order.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('signing-order', this.flow.answers(), this.userId()),
    );
  }
}
