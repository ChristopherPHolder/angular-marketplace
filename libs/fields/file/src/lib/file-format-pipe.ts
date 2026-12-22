import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { FileValue, formatOf } from './file';

/** "PDF", for people who need to know whether they can open it. */
@Pipe({ name: 'fileFormat', pure: false })
export class FileFormatPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: FileValue | undefined): string {
    if (value === undefined) return '';
    return formatOf(value);
  }
}
