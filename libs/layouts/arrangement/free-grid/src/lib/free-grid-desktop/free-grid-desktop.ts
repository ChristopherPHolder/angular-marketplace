import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readFreeGridOptions } from '../free-grid-options';
import { placeItems } from '../place-items';

/** Every widget exactly where the market put it, on a grid of twelve columns. */
@Component({
  selector: 'layout-free-grid-desktop',
  imports: [NgTemplateOutlet],
  template: `
    <div class="grid">
      @for (placed of placed(); track placed.item.id) {
        <div
          class="cell"
          [style.--column]="placed.place.column"
          [style.--row]="placed.place.row"
          [style.--width]="placed.place.width"
          [style.--height]="placed.place.height"
        >
          <ng-container [ngTemplateOutlet]="placed.item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './free-grid-desktop.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--row-height.px]': 'settings().rowHeight',
  },
})
export class FreeGridDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFreeGridOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly placed = computed(() =>
    placeItems(this.items(), this.settings().places),
  );
}
