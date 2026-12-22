import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readGrade } from '../grade';
import { OnScalePipe } from '../on-scale-pipe';

/** Grade in a table, one line high. */
@Component({
  selector: 'field-grade-table-cell',
  imports: [OnScalePipe],
  template: ` {{ value() | onScale: attribute() }} `,
})
export class GradeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });
}
