import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { Limit, Limits, readRange } from '@marketplace/fields/shared';
import { starNames } from '../rating';

/** Rating beside the search results. */
@Component({
  selector: 'field-rating-filter',
  imports: [Limits],
  template: `
    <field-limits
      [label]="attribute().label"
      [limits]="limits()"
      [value]="value()"
      (chosen)="valueChange.emit($event)"
    />
  `,
})
export class RatingFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly limits = computed<readonly Limit[]>(() =>
    // "1 star and up" would leave nothing out.
    starNames(this.attribute())
      .map((_, index) => index + 1)
      .slice(1, -1)
      .reverse()
      .map((min) => ({
        label: this.texts.text('{stars} stars and up', { stars: min }),
        range: { min },
      })),
  );
}
