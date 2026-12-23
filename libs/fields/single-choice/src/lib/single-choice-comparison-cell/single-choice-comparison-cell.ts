import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSingleChoice } from '../single-choice';

/** Single choice next to other listings. */
@Component({
  selector: 'field-single-choice-comparison-cell',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class SingleChoiceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSingleChoice,
  });
}
