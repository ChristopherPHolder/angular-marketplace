import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ModelFile, readModelFile } from '../model-file';
import { ModelFormatPipe } from '../model-format-pipe';

/** Model file in a table, one line high. */
@Component({
  selector: 'field-model-file-table-cell',
  imports: [ModelFormatPipe],
  template: `
    <span [title]="value()?.name ?? ''">{{ value() | modelFormat }}</span>
  `,
})
export class ModelFileTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ModelFile | undefined, unknown>(undefined, {
    transform: readModelFile,
  });
}
