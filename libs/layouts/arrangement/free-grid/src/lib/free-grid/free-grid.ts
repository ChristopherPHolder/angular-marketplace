import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { placeItems } from '../place-items';
import { LayoutItem } from '@marketplace/core/layout/util';
import {
  GAPS,
  FREE_GRID_DEFAULTS,
  readFreeGridOptions,
} from '../free-grid-options';

/**
 * Every widget exactly where the market put it, on a grid of twelve columns.
 * A narrow place keeps only the order, with small widgets two in a row.
 */
@Component({
  selector: 'layout-free-grid',
  imports: [NgTemplateOutlet],
  template: `
    <div
      class="grid"
      [style.--gap]="gaps[options().gap]"
      [style.--row-height.px]="options().rowHeight"
    >
      @for (placed of placed(); track placed.item.id) {
        <div
          class="cell"
          [class.small]="placed.place.width <= 4"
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
  styleUrl: './free-grid.scss',
})
export class FreeGrid {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(FREE_GRID_DEFAULTS, {
    transform: readFreeGridOptions,
  });

  protected readonly gaps = GAPS;
  protected readonly placed = computed(() =>
    placeItems(this.items(), this.options().places),
  );
}
