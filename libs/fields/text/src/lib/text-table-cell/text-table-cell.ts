import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { BriefPipe } from '../brief-pipe';
import { readText } from '../text';

/** Text in a table, one line high. */
@Component({
  selector: 'field-text-table-cell',
  imports: [BriefPipe],
  template: `
    <span [title]="value() | brief: attribute().settings : 'column'">{{
      value() | brief: attribute().settings : 'table'
    }}</span>
  `,
  styles: `
    :host {
      display: block;
      white-space: nowrap;
    }
  `,
})
export class TextTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
