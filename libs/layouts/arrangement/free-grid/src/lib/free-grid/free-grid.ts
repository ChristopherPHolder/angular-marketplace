import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { placeItems } from '../place-items';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { FREE_GRID_OPTIONS } from '../free-grid-options';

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
      [style.--gap]="distances[options().gap]"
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
  readonly options = input(FREE_GRID_OPTIONS.standard, {
    transform: FREE_GRID_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
  protected readonly placed = computed(() =>
    placeItems(this.items(), this.options().places),
  );
}
