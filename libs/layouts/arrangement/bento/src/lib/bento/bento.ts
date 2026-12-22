import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { bentoTiles } from '../bento-tiles';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { BENTO_OPTIONS } from '../bento-options';

/**
 * Tiles of different sizes that together fill a rectangle, with the first as the largest.
 * In a narrow place that one stays large, and the others follow in one column.
 */
@Component({
  selector: 'layout-bento',
  imports: [NgTemplateOutlet],
  template: `
    <div
      class="tiles"
      [class.framed]="options().framed"
      [class.lead-at-end]="options().lead === 'end'"
      [style.--gap]="distances[options().gap]"
      [style.--row-height.px]="options().rowHeight"
    >
      @for (item of items(); track item.id) {
        <div
          class="tile"
          [style.--columns]="tiles()[$index].columns"
          [style.--rows]="tiles()[$index].rows"
        >
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './bento.scss',
})
export class Bento {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(BENTO_OPTIONS.standard, {
    transform: BENTO_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
  protected readonly tiles = computed(() => bentoTiles(this.items().length));
}
