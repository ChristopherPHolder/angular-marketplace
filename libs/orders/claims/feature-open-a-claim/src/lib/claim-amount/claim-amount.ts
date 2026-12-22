import { Component, computed, input, model } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Slider } from '@marketplace/design-system/slider';
import { Money } from '@marketplace/toolkit/money';

/** How much of the price somebody wants back, when they keep the thing. */
@Component({
  selector: 'orders-claim-amount',
  imports: [MoneyPipe, Slider, TextPipe],
  template: `<p>
      <strong>{{ amount() | money }}</strong>
      {{ '{share} % of what you paid' | text: { share: share() } }}
    </p>
    <ds-slider
      [label]="'How much would be fair?' | text"
      [min]="5"
      [max]="95"
      [step]="5"
      [(value)]="share"
    />`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    p {
      margin: 0;
    }
    strong {
      font: 700 1.5rem / 1.2 var(--font-heading);
    }
  `,
})
export class ClaimAmount {
  readonly paid = input.required<Money>();
  /** In percent. */
  readonly share = model.required<number>();

  protected readonly amount = computed(() => partOf(this.paid(), this.share()));
}

export function partOf({ amount, currency }: Money, share: number): Money {
  return { amount: Math.round(amount * share) / 100, currency };
}
