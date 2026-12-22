import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Material, readMaterialMix } from '../material-mix';
import { MaterialsPipe } from '../materials-pipe';

/** Material mix on a card, where there is room for a few letters. */
@Component({
  selector: 'field-material-mix-card-label',
  imports: [MaterialsPipe],
  template: ` {{ value() | materials: 'short' }} `,
})
export class MaterialMixCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Material[] | undefined, unknown>(undefined, {
    transform: readMaterialMix,
  });
}
