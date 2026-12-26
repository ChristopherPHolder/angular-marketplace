import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readDuration } from '../duration';
import { DurationPipe } from '../duration-pipe';

/** Duration in a table, one line high. */
@Component({
  selector: 'field-duration-table-cell',
  imports: [DurationPipe],
  template: ` {{ value() | duration: attribute().unit }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DurationTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readDuration,
  });
}
