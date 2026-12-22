import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { MASONRY_OPTIONS } from '../masonry-options';

/**
 * Widgets of different heights without holes between them. Browsers that know
 * `grid-lanes` read from side to side, the others from top to bottom.
 */
@Component({
  selector: 'layout-masonry',
  imports: [NgTemplateOutlet],
  template: `
    <div
      [class]="['wall', options().onPhone]"
      [style.--gap]="distances[options().gap]"
      [style.--column-width.px]="options().columnWidth"
    >
      @for (item of items(); track item.id) {
        <div class="brick">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './masonry.scss',
})
export class Masonry {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(MASONRY_OPTIONS.standard, {
    transform: MASONRY_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
}
