import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { OUTLOOKS, outlookOf } from '@marketplace/purchase/offers/util';
import { Money } from '@marketplace/toolkit/money';

/** Below half the price, the line only says that it is far away. */
const FROM = 0.5;
const placeOf = (share: number) =>
  Math.min(1, Math.max(0, (share - FROM) / (1 - FROM))) * 100;

/** Where a price stands on the way to what the seller asks, and what usually comes of it. */
@Component({
  selector: 'purchase-price-outlook',
  imports: [MoneyPipe, TextPipe],
  template: `<div class="line" aria-hidden="true">
      @for (zone of zones; track zone.name) {
        <span [class]="zone.name" [style.flex-grow]="zone.size"></span>
      }
      @if (amount()) {
        <i [style.inset-inline-start.%]="place()"></i>
      }
    </div>
    <p role="status">
      @if (amount()) {
        <strong>
          @if (below(); as percent) {
            {{ '{percent}% below the price' | text: { percent } }}
          } @else {
            {{ 'The full price' | text }}
          }
        </strong>
        {{ outlook().text | text }}
      } @else {
        {{
          'The seller asks for {amount}' | text: { amount: (price() | money) }
        }}
      }
    </p>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    .line {
      position: relative;
      display: flex;
      gap: 3px;
      block-size: 0.5rem;
    }
    .line span {
      flex-basis: 0;
      border-radius: 1rem;
      background: var(--zone);
    }
    .low {
      --zone: color-mix(
        in oklab,
        var(--color-danger) 45%,
        var(--color-surface)
      );
    }
    .fair {
      --zone: color-mix(
        in oklab,
        var(--color-warning) 55%,
        var(--color-surface)
      );
    }
    .good {
      --zone: color-mix(
        in oklab,
        var(--color-success) 60%,
        var(--color-surface)
      );
    }
    i {
      position: absolute;
      inset-block-start: 50%;
      inline-size: 1.25rem;
      aspect-ratio: 1;
      border: 3px solid var(--color-surface);
      border-radius: 50%;
      background: var(--color-text);
      box-shadow: 0 0 0 1px var(--color-border);
      translate: -50% -50%;
      transition: inset-inline-start var(--motion) var(--ease-out);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      color: var(--color-text);
    }
    @media (prefers-reduced-motion: reduce) {
      i {
        transition: none;
      }
    }
  `,
})
export class PriceOutlook {
  readonly price = input.required<Money>();
  readonly amount = input<number | null>(null);

  protected readonly zones = OUTLOOKS.map(({ name, from }, index) => ({
    name,
    size: placeOf(OUTLOOKS[index - 1]?.from ?? 1) - placeOf(from),
  })).toReversed();
  private readonly share = computed(
    () => (this.amount() ?? 0) / (this.price().amount || 1),
  );
  protected readonly place = computed(() => placeOf(this.share()));
  protected readonly below = computed(() =>
    Math.max(0, Math.round((1 - this.share()) * 100)),
  );
  protected readonly outlook = computed(() =>
    outlookOf(this.amount() ?? 0, this.price()),
  );
}
