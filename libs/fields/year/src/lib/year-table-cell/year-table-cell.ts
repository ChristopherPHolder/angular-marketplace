import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readYear } from '../year';

/** Year in a table, one line high. */
@Component({
  selector: 'field-year-table-cell',
  template: ` {{ value() }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class YearTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readYear,
  });
}
