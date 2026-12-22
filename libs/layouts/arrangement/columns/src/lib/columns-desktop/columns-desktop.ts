import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import {
  GAP_SIZES,
  ColumnsOptions,
  readColumnsOptions,
} from '../columns-options';

/** Widgets next to each other. In a narrow place it shows fewer columns, down to one. */
@Component({
  selector: 'layout-columns-desktop',
  imports: [NgTemplateOutlet],
  template: `
    <div
      class="columns"
      [class.dividers]="settings().dividers"
      [class.many]="settings().columns > 2"
    >
      @for (item of items(); track item.id) {
        <div class="column">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './columns-desktop.scss',
  host: { '[style.--gap]': 'gap()', '[style.--tracks]': 'tracks()' },
})
export class ColumnsDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readColumnsOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly tracks = computed(() => tracksFor(this.settings()));
}

function tracksFor({ columns, split }: ColumnsOptions): string {
  return Array.from({ length: columns }, (_, index) => {
    const wide =
      columns > 1 &&
      ((split === 'first' && index === 0) ||
        (split === 'last' && index === columns - 1));
    return `minmax(0, ${wide ? 2 : 1}fr)`;
  }).join(' ');
}
