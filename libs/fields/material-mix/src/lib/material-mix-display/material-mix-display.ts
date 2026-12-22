import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Material, readMaterialMix } from '../material-mix';
import { MaterialsPipe } from '../materials-pipe';

/** Material mix on the page of a listing. */
@Component({
  selector: 'field-material-mix-display',
  imports: [MaterialsPipe],
  template: `
    @if (value(); as materials) {
      <div class="bar" aria-hidden="true">
        @for (material of materials; track $index) {
          <span
            [style.flex-grow]="material.share"
            [style.opacity]="1 - ($index * 0.6) / materials.length"
          ></span>
        }
      </div>
      <ul>
        @for (material of materials; track $index) {
          <li>
            <span
              class="key"
              aria-hidden="true"
              [style.opacity]="1 - ($index * 0.6) / materials.length"
            ></span>
            {{ [material] | materials }}
          </li>
        }
      </ul>
    }
  `,
  styleUrl: './material-mix-display.scss',
})
export class MaterialMixDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Material[] | undefined, unknown>(undefined, {
    transform: readMaterialMix,
  });
}
