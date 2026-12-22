import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readEvenGridOptions } from '../even-grid-options';

/** As many columns as fit, all the same width. */
@Component({
  selector: 'layout-even-grid-desktop',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <div class="cell">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './even-grid-desktop.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--min-width.px]': 'settings().minWidth',
    '[style.--columns]': 'settings().maxColumns',
    '[class.same-height]': 'settings().sameHeight',
  },
})
export class EvenGridDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readEvenGridOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
}
