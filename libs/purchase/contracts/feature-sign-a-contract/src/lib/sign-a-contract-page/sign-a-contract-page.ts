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
  template: `<core-page-layout
    page="purchase/contracts/sign-a-contract"
    [context]="{ orderId: orderId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Sign a contract"
        intro="Read it once more. Your name counts as a signature."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="Signed. Both of you get a copy by e-mail."
          (again)="flow.startAgain()"
        >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Sign the contract"
          (sent)="send()"
        />
      }
    </ng-template>
  </core-page-layout>`,
  styles: `
    core-form-flow {
      display: block;
      max-inline-size: 42rem;
    }
  `,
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
