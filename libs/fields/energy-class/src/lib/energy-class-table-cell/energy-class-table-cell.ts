import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readEnergyClass } from '../energy-class';

/** Energy class in a table, one line high. */
@Component({
  selector: 'field-energy-class-table-cell',
  template: ` {{ value() }} `,
})
export class EnergyClassTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEnergyClass,
  });
}
