import { Pipe, PipeTransform, inject } from '@angular/core';
import { RowColumn } from '@marketplace/core/forms/util';
import { Texts } from '@marketplace/core/localization/util';
import { writeCell } from './table';

/** "Mar 1, 2024", "84,000 km" or "Yes", by what the column is for. */
@Pipe({ name: 'cell', pure: false })
export class CellPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined, column: RowColumn): string {
    if (value === undefined) return '';

    return writeCell(value, column, this.texts);
  }
}
