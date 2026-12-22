import { Pipe, PipeTransform, inject } from '@angular/core';
import { RowColumn } from '@marketplace/core/forms/util';
import { Texts } from '@marketplace/core/localization/util';
import { toNumber } from '@marketplace/product/basics/util';

/**
 * What a seller wrote in a cell of a table, the way the market writes it:
 * `{{ line[column.name] | cell: column }}`. A day may also be a year or a month.
 */
@Pipe({ name: 'cell', pure: false })
export class CellPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    cell: string | undefined,
    { type, unit }: Pick<RowColumn, 'type' | 'unit'>,
  ): string {
    if (!cell) return '';
    switch (type) {
      case 'number': {
        const number = toNumber(cell);
        return number === undefined
          ? this.texts.text(cell)
          : this.texts.amount(number, unit);
      }
      case 'date':
        return this.writeDate(cell);
      case 'yes-no':
        return this.texts.text(cell === 'yes' ? 'Yes' : 'No');
      default:
        return this.texts.text(cell);
    }
  }

  private writeDate(cell: string): string {
    if (/^\d{4}-\d{2}-\d{2}$/.test(cell)) return this.texts.date(cell);
    if (!/^\d{4}-\d{2}$/.test(cell)) return this.texts.text(cell);
    return new Intl.DateTimeFormat(this.texts.language(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${cell}-01`));
  }
}
