import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSingleChoice } from '../single-choice';

/** Single choice in a table, one line high. */
@Component({
  selector: 'field-single-choice-table-cell',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class SingleChoiceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSingleChoice,
  });
}
