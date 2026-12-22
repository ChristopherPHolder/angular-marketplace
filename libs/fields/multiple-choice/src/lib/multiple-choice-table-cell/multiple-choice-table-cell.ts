import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FewPipe } from '../few-pipe';
import { readMultipleChoice } from '../multiple-choice';

/** Multiple choice in a table, one line high. */
@Component({
  selector: 'field-multiple-choice-table-cell',
  imports: [FewPipe],
  template: ` {{ value() | few: 3 }} `,
})
export class MultipleChoiceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readMultipleChoice,
  });
}
