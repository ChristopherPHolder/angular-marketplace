import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { formatFileSize } from '@marketplace/toolkit/files';

/** "2.4 MB", in the language of the market. */
@Pipe({ name: 'fileSize', pure: false })
export class FileSizePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined): string {
    if (value === undefined) return '';
    return formatFileSize(value, this.texts.language());
  }
}
