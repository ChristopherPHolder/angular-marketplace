import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ClockPipe } from '@marketplace/fields/shared';
import { readTime } from '../time';

/** Time in a table, one line high. */
@Component({
  selector: 'field-time-table-cell',
  imports: [ClockPipe],
  template: ` {{ value() | clock }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class TimeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readTime,
  });
}
