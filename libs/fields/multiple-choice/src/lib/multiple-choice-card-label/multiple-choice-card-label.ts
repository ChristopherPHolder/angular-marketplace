import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FewPipe } from '../few-pipe';
import { readMultipleChoice } from '../multiple-choice';

/** Multiple choice on a card, where there is room for a few letters. */
@Component({
  selector: 'field-multiple-choice-card-label',
  imports: [FewPipe],
  template: ` {{ value() | few }} `,
})
export class MultipleChoiceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readMultipleChoice,
  });
}
