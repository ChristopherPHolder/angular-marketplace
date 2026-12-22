import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { EVEN_GRID_OPTIONS } from '../even-grid-options';

/** As many columns as fit, all the same width. */
@Component({
  selector: 'layout-even-grid',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    <div
      [class]="['cells', options().onPhone]"
      [class.same-height]="options().sameHeight"
      [style.--gap]="distances[options().gap]"
      [style.--min-width.px]="options().minWidth"
      [style.--columns]="options().maxColumns"
      [attr.data-previous]="'Previous' | text"
      [attr.data-next]="'Next' | text"
    >
      @for (item of items(); track item.id) {
        <div class="cell">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './even-grid.scss',
})
export class EvenGrid {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(EVEN_GRID_OPTIONS.standard, {
    transform: EVEN_GRID_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
}
