import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import { STEPS } from '../sign-a-contract-steps';

/** Read it once more. Your name counts as a signature. */
@Component({
  selector: 'purchase-sign-a-contract-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './sign-a-contract-page.html',
})
export class SignAContractPage {
  private readonly store = inject(ContractsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/contracts/sign-a-contract',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Sign a contract',
      description: 'Read it once more. Your name counts as a signature.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('sign-a-contract', this.flow.answers(), this.orderId()),
    );
  }
}
