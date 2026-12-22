import { Component, computed, inject, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Scale } from '@marketplace/design-system/scale';
import { PriceRatingLevel, PriceRatingOptions } from '../price-rating-options';
import { PriceRatingStanding } from '../price-rating-standing';

/** The whole scale, with this one marked on it. */
@Component({
  selector: 'listing-price-rating-steps',
  imports: [AmountPipe, Scale, TextPipe],
  template: `<p class="value">
      {{ standing().value | amount: '% of the usual price' }}
    </p>
    <ds-scale
      [label]="options().title | text"
      [levels]="names()"
      [current]="standing().level"
    />
    <p class="text">{{ standing().text | text }}</p>`,
  styles: `
    .value {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.75rem / 1.2 var(--font-heading);
    }
    .text {
      max-inline-size: 60ch;
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class PriceRatingSteps {
  readonly options = input.required<PriceRatingOptions>();
  readonly standing = input.required<PriceRatingStanding>();
  readonly levels = input.required<readonly PriceRatingLevel[]>();

  private readonly texts = inject(Texts);
  protected readonly names = computed(() =>
    this.levels().map(({ name }) => this.texts.text(name)),
  );
}
