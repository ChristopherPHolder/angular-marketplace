import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readGrade } from '../grade';

/** Grade on a card, where there is room for a few letters. */
@Component({
  selector: 'field-grade-card-label',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class GradeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });
}
