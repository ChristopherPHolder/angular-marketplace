import { Component, computed, input } from '@angular/core';
import { Gauge } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PriceRatingLevel, PriceRatingOptions } from '../price-rating-options';
import { PriceRatingStanding } from '../price-rating-standing';

/** A needle on a half circle, as in a car. */
@Component({
  selector: 'listing-price-rating-dial',
  imports: [Gauge, TextPipe],
  template: `<core-gauge
      [label]="options().title | text"
      [height]="180"
      [value]="standing().value"
      [max]="highest()"
    />
    <p>
      <strong>{{ standing().name | text }}</strong
      ><span>{{ standing().text | text }}</span>
    </p>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 24rem;
      margin-inline: auto;
      text-align: center;
    }
    p {
      display: grid;
      margin: 0;
    }
    strong {
      font: 600 1.25rem var(--font-heading);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class PriceRatingDial {
  readonly options = input.required<PriceRatingOptions>();
  readonly standing = input.required<PriceRatingStanding>();
  readonly levels = input.required<readonly PriceRatingLevel[]>();

  /** Numbers may go beyond where the last level starts. */
  protected readonly highest = computed(() =>
    Math.max(this.standing().value, (this.levels().at(-1)?.from ?? 0) * 1.25),
  );
}
