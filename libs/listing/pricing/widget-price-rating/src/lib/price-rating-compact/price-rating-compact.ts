import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import { PriceRatingLevel, PriceRatingOptions } from '../price-rating-options';
import { PriceRatingStanding } from '../price-rating-standing';

/** The level in a word, with a small bar beside it. */
@Component({
  selector: 'listing-price-rating-compact',
  imports: [Meter, TextPipe],
  template: `<div class="line">
    <strong>{{ standing().name | text }}</strong>
    <ds-meter
      [hideText]="true"
      [label]="options().title | text"
      [value]="standing().level + 1"
      [max]="levels().length"
      [parts]="levels().length"
      [valueText]="standing().name | text"
    />
    <span>{{
      '{value} % of the usual price' | text: { value: standing().value }
    }}</span>
  </div>`,
  styles: `
    .line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    ds-meter {
      flex: 1 1 6rem;
      max-inline-size: 14rem;
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class PriceRatingCompact {
  readonly options = input.required<PriceRatingOptions>();
  readonly standing = input.required<PriceRatingStanding>();
  readonly levels = input.required<readonly PriceRatingLevel[]>();
}
