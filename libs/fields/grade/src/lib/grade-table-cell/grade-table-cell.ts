import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readGrade } from '../grade';

/** Grade in a table, one line high. */
@Component({
  selector: 'field-grade-table-cell',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class GradeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });
}
