import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { FileValue, MODEL_FORMATS, modelFormatOf } from './file';

/** What a 3D model is good for, and nothing for other files. */
@Pipe({ name: 'modelUse', pure: false })
export class ModelUsePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: FileValue | undefined): string {
    if (value === undefined) return '';

    return this.texts.text(
      MODEL_FORMATS[modelFormatOf(value.name) ?? ''] ?? '',
    );
  }
}
