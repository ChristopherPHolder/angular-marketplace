import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readStickyPairOptions } from '../sticky-pair-options';
import { splitPair } from '../split-pair';

/** Two columns. One stays in view while the other, longer one scrolls past. */
@Component({
  selector: 'layout-sticky-pair-desktop',
  imports: [NgTemplateOutlet],
  template: `
    <div class="pair">
      @if (settings().sticky === 'first') {
        <ng-container [ngTemplateOutlet]="sticky" />
      }
      <div class="moving">
        @for (item of pair().moving; track item.id) {
          <ng-container [ngTemplateOutlet]="item.content" />
        }
      </div>
      @if (settings().sticky === 'last') {
        <ng-container [ngTemplateOutlet]="sticky" />
      }
    </div>

    <ng-template #sticky>
      @if (pair().sticky; as item) {
        <div class="sticky">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </ng-template>
  `,
  styleUrl: './sticky-pair-desktop.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--offset.px]': 'settings().offset',
    '[style.--tracks]': 'tracks()',
  },
})
export class StickyPairDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStickyPairOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly pair = computed(() =>
    splitPair(this.items(), this.settings().sticky),
  );
  protected readonly tracks = computed(() => {
    const { share, sticky } = this.settings();
    const first = sticky === 'first' ? share : 100 - share;
    return `minmax(0, ${first}fr) minmax(0, ${100 - first}fr)`;
  });
}
