import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Material, readMaterialMix } from '../material-mix';
import { MaterialsPipe } from '../materials-pipe';

/** Material mix in a table, one line high. */
@Component({
  selector: 'field-material-mix-table-cell',
  imports: [MaterialsPipe],
  template: `
    <span [title]="value() | materials">{{
      value() | materials: 'short'
    }}</span>
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class MaterialMixTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Material[] | undefined, unknown>(undefined, {
    transform: readMaterialMix,
  });
}
