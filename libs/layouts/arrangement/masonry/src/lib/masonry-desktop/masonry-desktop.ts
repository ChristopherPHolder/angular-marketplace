import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readMasonryOptions } from '../masonry-options';

/**
 * Widgets of different heights without holes between them. Browsers that know
 * `grid-lanes` read from side to side, the others from top to bottom.
 */
@Component({
  selector: 'layout-masonry-desktop',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <div class="brick">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './masonry-desktop.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--column-width.px]': 'settings().columnWidth',
  },
})
export class MasonryDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readMasonryOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
}
