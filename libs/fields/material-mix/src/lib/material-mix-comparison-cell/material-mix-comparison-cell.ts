import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Material, readMaterialMix } from '../material-mix';
import { MaterialsPipe } from '../materials-pipe';

/** Material mix next to other listings. */
@Component({
  selector: 'field-material-mix-comparison-cell',
  imports: [MaterialsPipe],
  template: ` {{ value() | materials }} `,
})
export class MaterialMixComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Material[] | undefined, unknown>(undefined, {
    transform: readMaterialMix,
  });
}
