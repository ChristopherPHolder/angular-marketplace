import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Share, readComposition } from '../composition';
import { SharesPipe } from '../shares-pipe';

/** Composition on the page of a listing. */
@Component({
  selector: 'field-composition-display',
  imports: [SharesPipe],
  template: `
    @if (value(); as parts) {
      <div class="bar" aria-hidden="true">
        @for (one of parts; track $index) {
          <span
            [style.flex-grow]="one.share"
            [style.opacity]="1 - ($index * 0.6) / parts.length"
          ></span>
        }
      </div>
      <ul>
        @for (one of parts; track $index) {
          <li>
            <span
              class="key"
              aria-hidden="true"
              [style.opacity]="1 - ($index * 0.6) / parts.length"
            ></span>
            {{ [one] | shares }}
          </li>
        }
      </ul>
    }
  `,
  styleUrl: './composition-display.scss',
})
export class CompositionDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Share[] | undefined, unknown>(undefined, {
    transform: readComposition,
  });
}
