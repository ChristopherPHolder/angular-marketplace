import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readNumber } from '../number';
import { NumberWithUnitPipe } from '../number-with-unit-pipe';

/** Number on the page of a listing. */
@Component({
  selector: 'field-number-display',
  imports: [NumberWithUnitPipe],
  template: ` {{ value() | numberWithUnit: attribute().unit }} `,
})
export class NumberDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });
}
