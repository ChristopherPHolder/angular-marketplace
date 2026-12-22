import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Rating } from '@marketplace/design-system/rating';
import { RatingValue, readRating, starNames } from '../rating';
import { StarsPipe } from '../stars-pipe';

/** Rating next to other listings. */
@Component({
  selector: 'field-rating-comparison-cell',
  imports: [Rating, StarsPipe],
  template: `
    @if (value(); as rating) {
      <ds-rating
        [value]="rating.value"
        [max]="names().length"
        [label]="rating.value | stars: names().length"
        [valueText]="rating.value | stars"
      />
    }
  `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class RatingComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RatingValue | undefined, unknown>(undefined, {
    transform: readRating,
  });

  protected readonly names = computed(() => starNames(this.attribute()));
}
