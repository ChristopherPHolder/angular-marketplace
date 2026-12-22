import { Pipe, PipeTransform, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { RowColumn } from '@marketplace/core/forms/util';
import { Texts } from '@marketplace/core/localization/util';
import { writeCell } from './table';

/** A whole line, for places that are too small for a table: "Mar 1, 2024, New brakes, 84,000 km". */
@Pipe({ name: 'line', pure: false })
export class LinePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined, columns: readonly RowColumn[]): string {
    if (value === undefined) return '';

    const cells = rowsIn(value)[0] ?? [];
    return columns
      .map((column, index) => writeCell(cells[index] ?? '', column, this.texts))
      .filter(Boolean)
      .join(', ');
  }
}
