import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Rating } from '@marketplace/design-system/rating';
import { RatingValue, readRating, starNames } from '../rating';
import { StarsPipe } from '../stars-pipe';

/** Rating on the page of a listing. */
@Component({
  selector: 'field-rating-display',
  imports: [NumberPipe, Rating, StarsPipe, TextPipe],
  template: `
    @if (value(); as rating) {
      <ds-rating
        [value]="rating.value"
        [max]="names().length"
        [label]="rating.value | stars: names().length"
        [valueText]="rating.value | stars"
      />
      @if (rating.count !== undefined) {
        <span class="count">{{
          '{count} ratings' | text: { count: rating.count | number }
        }}</span>
      }
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    .count {
      color: var(--color-text-muted);
    }
  `,
})
export class RatingDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RatingValue | undefined, unknown>(undefined, {
    transform: readRating,
  });

  protected readonly names = computed(() => starNames(this.attribute()));
}
