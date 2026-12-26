import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Textarea } from '@marketplace/design-system/textarea';
import { AmountIdeas } from '@marketplace/entities/offer/ui';
import { offerIdeas, offerProblem } from '@marketplace/purchase/offers/util';
import { Money } from '@marketplace/toolkit/money';
import { PriceOutlook } from '../price-outlook/price-outlook';

export interface WrittenOffer {
  readonly amount: number;
  readonly message?: string;
}

/** What somebody would pay, with a feeling for what comes of it, and a word to the seller. */
@Component({
  selector: 'purchase-offer-form',
  imports: [
    AmountIdeas,
    Button,
    FormField,
    Input,
    MoneyPipe,
    PriceOutlook,
    TextPipe,
    Textarea,
  ],
  template: `<form (submit)="send($event)">
    @if (ideas().length) {
      <entity-amount-ideas
        [ideas]="ideas()"
        [wanted]="amount()"
        (chosen)="written.set('' + $event)"
      />
    }
    <ds-form-field
      class="amount"
      [label]="'You offer' | text"
      [note]="price().currency"
      [error]="shownProblem() | text"
    >
      <input
        dsInput
        type="number"
        inputmode="decimal"
        min="0"
        step="any"
        autocomplete="off"
        [(value)]="written"
      />
    </ds-form-field>
    <purchase-price-outlook [price]="price()" [amount]="amount()" />
    <ds-form-field
      [label]="'A word to the seller' | text"
      [note]="'optional' | text"
      [help]="'When you could pick it up, or why you like it.' | text"
    >
      <textarea
        dsTextarea
        rows="3"
        maxlength="500"
        [(value)]="message"
      ></textarea>
    </ds-form-field>
    <button dsButton size="large" type="submit" [loading]="busy()">
      @if (amount() && !problem()) {
        {{ 'Offer {amount}' | text: { amount: (offered() | money) } }}
      } @else {
        {{ 'Send the offer' | text }}
      }
    </button>
    <p>
      {{
        'The seller answers within two days. You only pay when they say yes.'
          | text
      }}
    </p>
  </form>`,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 6);
      max-inline-size: 36rem;
    }
    .amount {
      max-inline-size: 16rem;
    }
    button {
      justify-self: start;
    }
    p {
      margin: calc(var(--space) * -3) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class OfferForm {
  /** What the seller asks for. */
  readonly price = input.required<Money>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly sent = output<WrittenOffer>();

  protected readonly ideas = computed(() =>
    offerIdeas(this.price()).map(({ amount, below }) => ({
      amount,
      label: '{percent}% less',
      values: { percent: below },
    })),
  );
  protected readonly written = signal('');
  protected readonly message = signal('');
  protected readonly amount = computed(() => {
    const written = this.written().trim();
    return written ? Number(written) : null;
  });
  protected readonly offered = computed(() => ({
    ...this.price(),
    amount: this.amount() ?? 0,
  }));
  protected readonly problem = computed(() =>
    offerProblem(this.amount(), this.price()),
  );
  private readonly wasSent = signal(false);
  /** Nobody hears about a mistake while they still write. */
  protected readonly shownProblem = computed(() =>
    this.wasSent() ? (this.problem() ?? '') : '',
  );

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    const amount = this.amount();
    if (!amount || this.problem()) return;
    const message = this.message().trim();
    this.sent.emit({ amount, ...(message && { message }) });
  }
}
