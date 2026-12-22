import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readBentoOptions } from '../bento-options';
import { bentoTiles } from '../bento-tiles';

/** Tiles of different sizes that together fill a rectangle, with the first as the largest. */
@Component({
  selector: 'layout-bento-desktop',
  imports: [NgTemplateOutlet],
  template: `
    <div class="tiles" [class.lead-at-end]="settings().lead === 'end'">
      @for (item of items(); track item.id; let index = $index) {
        <div
          class="tile"
          [style.--columns]="tiles()[index].columns"
          [style.--rows]="tiles()[index].rows"
        >
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './bento-desktop.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--row-height.px]': 'settings().rowHeight',
    '[class.framed]': 'settings().framed',
  },
})
export class BentoDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readBentoOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly tiles = computed(() => bentoTiles(this.items().length));
}
