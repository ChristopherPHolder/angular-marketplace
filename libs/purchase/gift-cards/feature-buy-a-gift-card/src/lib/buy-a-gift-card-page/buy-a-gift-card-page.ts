import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { GiftCardsStore } from '@marketplace/purchase/gift-cards/data-access';
import { STEPS } from '../buy-a-gift-card-steps';

/** Arrives by e-mail within minutes, or on the day you choose. */
@Component({
  selector: 'purchase-buy-a-gift-card-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  template: `<core-page-layout page="purchase/gift-cards/buy-a-gift-card">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Buy a gift card"
        intro="Arrives by e-mail within minutes, or on the day you choose."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="It is on its way, wrapped as you like it."
          (again)="flow.startAgain()"
        >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Buy the gift card"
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
export class BuyAGiftCardPage {
  private readonly store = inject(GiftCardsStore);

  protected readonly flow = injectFormFlow(
    'purchase/gift-cards/buy-a-gift-card',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Buy a gift card',
      description:
        'Arrives by e-mail within minutes, or on the day you choose.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('buy-a-gift-card', this.flow.answers()),
    );
  }
}
