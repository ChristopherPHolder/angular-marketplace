import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { RatingValue, readRating, starNames } from '../rating';
import { StarsPipe } from '../stars-pipe';

/** One star and a number: five stars take half of a card. */
@Component({
  selector: 'field-rating-card-label',
  imports: [Icon, StarsPipe],
  template: `
    @if (value(); as rating) {
      <ds-icon
        name="star"
        [filled]="true"
        [label]="rating.value | stars: names().length"
      />
      <span aria-hidden="true">{{ rating.value | stars }}</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--space);
    }
    ds-icon {
      color: var(--color-warning);
    }
  `,
})
export class RatingCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RatingValue | undefined, unknown>(undefined, {
    transform: readRating,
  });

  protected readonly names = computed(() => starNames(this.attribute()));
}
