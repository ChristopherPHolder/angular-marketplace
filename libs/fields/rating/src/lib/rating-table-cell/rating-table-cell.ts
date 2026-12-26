import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { RatingValue, readRating, starNames } from '../rating';
import { StarsPipe } from '../stars-pipe';

/** Rating in a table, one line high. */
@Component({
  selector: 'field-rating-table-cell',
  imports: [StarsPipe],
  template: `
    @if (value(); as rating) {
      {{ rating.value | stars }}&nbsp;/&nbsp;{{ names().length }}
    }
  `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class RatingTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RatingValue | undefined, unknown>(undefined, {
    transform: readRating,
  });

  protected readonly names = computed(() => starNames(this.attribute()));
}
