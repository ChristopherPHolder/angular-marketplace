import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSingleChoice } from '../single-choice';

/** Single choice on a card, where there is room for a few letters. */
@Component({
  selector: 'field-single-choice-card-label',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class SingleChoiceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSingleChoice,
  });
}
