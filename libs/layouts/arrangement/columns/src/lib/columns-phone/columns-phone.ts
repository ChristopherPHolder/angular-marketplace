import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readColumnsOptions } from '../columns-options';

/** No columns at all: one block after another, starting with the one that matters on a phone. */
@Component({
  selector: 'layout-columns-phone',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of ordered(); track item.id) {
      <div class="block">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './columns-phone.scss',
  host: { '[style.--gap]': 'gap()', '[class.dividers]': 'settings().dividers' },
})
export class ColumnsPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readColumnsOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);

  /** Moved in the page itself and not with CSS, so reading order and focus follow. */
  protected readonly ordered = computed(() => {
    const items = this.items();
    return this.settings().lastFirstOnPhone
      ? [...items.slice(-1), ...items.slice(0, -1)]
      : items;
  });
}
