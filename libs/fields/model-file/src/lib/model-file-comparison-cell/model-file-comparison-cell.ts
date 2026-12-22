import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FileSizePipe } from '../file-size-pipe';
import { ModelFile, readModelFile } from '../model-file';
import { ModelFormatPipe } from '../model-format-pipe';

/** Model file next to other listings. */
@Component({
  selector: 'field-model-file-comparison-cell',
  imports: [FileSizePipe, ModelFormatPipe],
  template: `
    @if (value(); as file) {
      {{ file | modelFormat }} {{ file.size | fileSize }}
    }
  `,
})
export class ModelFileComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ModelFile | undefined, unknown>(undefined, {
    transform: readModelFile,
  });
}
