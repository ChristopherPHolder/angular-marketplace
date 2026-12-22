import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readEvenGridOptions } from '../even-grid-options';

/** A tight grid with a fixed number of columns. A widget left alone in the last row fills it. */
@Component({
  selector: 'layout-even-grid-phone',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <div class="cell" [style.grid-column]="$last ? lastSpan() : null">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './even-grid-phone.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--columns]': 'settings().phoneColumns',
    '[class.same-height]': 'settings().sameHeight',
  },
})
export class EvenGridPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readEvenGridOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);

  /** What is left of the last row, so the grid never ends with a hole. */
  protected readonly lastSpan = computed(() => {
    const { phoneColumns } = this.settings();
    const before = (this.items().length - 1) % phoneColumns;
    return `span ${phoneColumns - before}`;
  });
}
