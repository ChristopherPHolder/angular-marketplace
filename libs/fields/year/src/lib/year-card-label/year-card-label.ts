import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readYear } from '../year';

/** Year on a card, where there is room for a few letters. */
@Component({ selector: 'field-year-card-label', template: ` {{ value() }} ` })
export class YearCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readYear,
  });
}
