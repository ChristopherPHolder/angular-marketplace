import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { MODEL_FORMATS, ModelFile, modelFormatOf } from './model-file';

/** "STL", or what that is good for. */
@Pipe({ name: 'modelFormat', pure: false })
export class ModelFormatPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: ModelFile | undefined, as?: 'use'): string {
    if (value === undefined) return '';

    const format = modelFormatOf(value.name) ?? '';
    return as === 'use'
      ? this.texts.text(MODEL_FORMATS[format])
      : format.toUpperCase();
  }
}
