import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSingleChoice } from '../single-choice';

/** Single choice on the page of a listing. */
@Component({
  selector: 'field-single-choice-display',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class SingleChoiceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSingleChoice,
  });
}
