import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ExcerptPipe } from '../excerpt-pipe';
import { readLongText } from '../long-text';

/** Long text in a table, one line high. */
@Component({
  selector: 'field-long-text-table-cell',
  imports: [ExcerptPipe],
  template: `
    <span [title]="value() ?? ''">{{ value() | excerpt: 50 }}</span>
  `,
  styles: `
    :host {
      display: block;
      white-space: nowrap;
    }
  `,
})
export class LongTextTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readLongText,
  });
}
