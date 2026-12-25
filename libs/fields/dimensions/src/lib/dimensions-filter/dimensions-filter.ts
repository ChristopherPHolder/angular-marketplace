import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { Between, readRange } from '@marketplace/fields/shared';

/** Beside the search results: the width, as that decides whether it fits. */
@Component({
  selector: 'field-dimensions-filter',
  imports: [Between],
  template: `
    <field-between
      from="Width from"
      to="Width to"
      [unit]="attribute().unit ?? 'cm'"
      [value]="value()"
      (chosen)="valueChange.emit($event)"
    />
  `,
})
export class DimensionsFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();
}
