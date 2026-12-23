import { Component, computed, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { ParcelLabel, dropsOf } from '@marketplace/selling/shipping/util';

/** What to bring where, once everything is packed. */
@Component({
  selector: 'selling-drop-list',
  imports: [AmountPipe, TextPipe],
  template: `<h2>{{ 'What to bring where' | text }}</h2>
    <dl>
      @for (drop of drops(); track drop.carrier) {
        <div>
          <dt>{{ drop.carrier }}</dt>
          <dd>
            {{
              (drop.parcels === 1 ? '1 parcel' : '{count} parcels')
                | text: { count: drop.parcels }
            }}, {{ drop.weight | amount: 'kg' }}
          </dd>
        </div>
      } @empty {
        <div>
          <dt>{{ 'Nothing is chosen' | text }}</dt>
        </div>
      }
    </dl>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    dl {
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 2);
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DropList {
  readonly labels = input.required<readonly ParcelLabel[]>();
  protected readonly drops = computed(() => dropsOf(this.labels()));
}
