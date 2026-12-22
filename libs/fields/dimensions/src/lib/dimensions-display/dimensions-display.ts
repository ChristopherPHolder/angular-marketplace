import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Dimensions, readDimensions } from '../dimensions';

/** On the page of a listing. The box is drawn in its proportions, which says more than numbers. */
@Component({
  selector: 'field-dimensions-display',
  imports: [NumberPipe, TextPipe],
  template: `
    @if (value(); as size) {
      <svg aria-hidden="true" [attr.viewBox]="drawing().viewBox">
        <path vector-effect="non-scaling-stroke" [attr.d]="drawing().path" />
      </svg>
      <dl>
        <div>
          <dt>{{ 'Width' | text }}</dt>
          <dd>{{ size.width | number }} {{ size.unit }}</dd>
        </div>
        <div>
          <dt>{{ 'Height' | text }}</dt>
          <dd>{{ size.height | number }} {{ size.unit }}</dd>
        </div>
        @if (size.depth; as depth) {
          <div>
            <dt>{{ 'Depth' | text }}</dt>
            <dd>{{ depth | number }} {{ size.unit }}</dd>
          </div>
        }
      </dl>
    }
  `,
  styleUrl: './dimensions-display.scss',
})
export class DimensionsDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Dimensions | undefined, unknown>(undefined, {
    transform: readDimensions,
  });

  protected readonly drawing = computed(() => {
    const { width = 1, height = 1, depth = 0 } = this.value() ?? {};
    // Seen from the front right, where the depth looks shorter than it is.
    const slant = depth * 0.35;
    const front = `M0 ${slant}h${width}v${height}h${-width}z`;
    const back = `M0 ${slant}l${slant} ${-slant}h${width}v${height}l${-slant} ${slant}M${width} ${slant}l${slant} ${-slant}`;
    return {
      viewBox: `0 0 ${width + slant} ${height + slant}`,
      path: depth ? front + back : front,
    };
  });
}
