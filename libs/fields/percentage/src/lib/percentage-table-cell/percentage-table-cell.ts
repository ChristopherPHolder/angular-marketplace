import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readPercentage } from '../percentage';
import { PercentagePipe } from '../percentage-pipe';

/** Percentage in a table, one line high. */
@Component({
  selector: 'field-percentage-table-cell',
  imports: [PercentagePipe],
  template: ` {{ value() | percentage }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PercentageTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readPercentage,
  });
}
