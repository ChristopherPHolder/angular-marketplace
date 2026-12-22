import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ModelFile, readModelFile } from '../model-file';
import { ModelFormatPipe } from '../model-format-pipe';

/** Model file on a card, where there is room for a few letters. */
@Component({
  selector: 'field-model-file-card-label',
  imports: [ModelFormatPipe],
  template: ` {{ value() | modelFormat }} `,
})
export class ModelFileCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ModelFile | undefined, unknown>(undefined, {
    transform: readModelFile,
  });
}
