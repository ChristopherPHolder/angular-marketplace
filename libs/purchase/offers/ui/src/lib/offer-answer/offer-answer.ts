import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { NextSteps } from '@marketplace/core/processes/ui';
import { NextStep } from '@marketplace/core/processes/util';
import { Button } from '@marketplace/design-system/button';
import {
  Offer,
  OfferStatus,
  amountOnTheTable,
  isOfferTooLate,
} from '@marketplace/entities/offer/model';

type Step = NextStep<OfferStatus>;

/** Both ask once more, because nobody can take them back. */
const NO: readonly Step[] = [
  { value: 'declined', label: 'No, thanks', isFinal: true },
];
const BACK: readonly Step[] = [
  { value: 'withdrawn', label: 'Take it back', isFinal: true },
];

/** What somebody can do about an offer they made: agree, pay, take it back, or try again. */
@Component({
  selector: 'purchase-offer-answer',
  imports: [Button, MarketLink, MoneyPipe, NextSteps, TextPipe],
  template: `@switch (state()) {
    @case ('countered') {
      <button
        dsButton
        type="button"
        [loading]="busy()"
        (click)="answered.emit('accepted')"
      >
        {{ 'Take it for {amount}' | text: { amount: (price() | money) } }}
      </button>
      <core-next-steps
        [steps]="no"
        [busy]="busy()"
        (chosen)="answered.emit($event)"
      />
    }
    @case ('accepted') {
      <a
        dsButton
        coreMarketLink="purchase/checkout"
        [marketLinkParams]="{ offerId: offer().id }"
        >{{ 'Pay {amount}' | text: { amount: (price() | money) } }}</a
      >
    }
    @case ('open') {
      <core-next-steps
        [steps]="back"
        [busy]="busy()"
        (chosen)="answered.emit($event)"
      />
    }
    @case ('over') {
      <a
        dsButton
        variant="secondary"
        coreMarketLink="purchase/offers"
        [marketLinkParams]="{ listingId: offer().listingId }"
        >{{ 'Make another offer' | text }}</a
      >
    }
  }`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class OfferAnswer {
  readonly offer = input.required<Offer>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly answered = output<OfferStatus>();

  protected readonly no = NO;
  protected readonly back = BACK;
  protected readonly price = computed(() => amountOnTheTable(this.offer()));
  protected readonly state = computed(() => {
    const offer = this.offer();
    const { status } = offer;
    if (status === 'paid') return undefined;
    const isRunning =
      status === 'open' || status === 'countered' || status === 'accepted';
    return isRunning && !isOfferTooLate(offer) ? status : 'over';
  });
}
