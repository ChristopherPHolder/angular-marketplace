import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NumberInput } from '@marketplace/design-system/number-input';
import {
  amountOnTheTable,
  Offer,
  OFFER_KIND,
  OfferDraft,
} from '@marketplace/entities/offer/model';

export type OfferAnswer = Pick<Partial<OfferDraft>, 'status' | 'counterAmount'>;

/** An offer right where two people talk, with what whoever sees it can do about it. */
@Component({
  selector: 'communication-offer-bubble',
  imports: [Button, Icon, KindLabel, MoneyPipe, NumberInput, TextPipe],
  templateUrl: './offer-bubble.html',
  styleUrl: './offer-bubble.scss',
  host: { '[class.agreed]': 'offer().status === "accepted"' },
})
export class OfferBubble {
  protected readonly offerKind = OFFER_KIND;
  readonly offer = input.required<Offer>();
  readonly ownId = input<string>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly answered = output<OfferAnswer>();
  readonly paid = output<void>();

  protected readonly isAsking = signal(false);
  protected readonly amount = computed(() => amountOnTheTable(this.offer()));
  private readonly isBuyer = computed(
    () => this.offer().buyerId === this.ownId(),
  );
  protected readonly isOver = computed(
    () => !OFFER_KIND.isOpen(this.offer()) && this.offer().status !== 'paid',
  );
  /** The seller answers an offer, and whoever made it answers what the seller asks for instead. */
  protected readonly canAnswer = computed(
    () => this.offer().status === (this.isBuyer() ? 'countered' : 'open'),
  );
  protected readonly canPay = computed(
    () => this.isBuyer() && this.offer().status === 'accepted',
  );
  /** Halfway, until the seller says otherwise. */
  protected readonly asked = linkedSignal<number | null>(() => {
    const { amount, askingPrice } = this.offer();
    return Math.round((amount.amount + askingPrice.amount) / 2);
  });
  protected readonly step = computed(() =>
    this.offer().askingPrice.amount < 200 ? 1 : 10,
  );

  protected counter(): void {
    const amount = this.asked();
    const { currency } = this.offer().amount;
    if (!amount || this.busy()) return;
    this.answered.emit({
      status: 'countered',
      counterAmount: { amount, currency },
    });
    this.isAsking.set(false);
  }
}
