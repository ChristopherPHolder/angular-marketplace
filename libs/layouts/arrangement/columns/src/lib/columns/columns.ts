import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAPS, COLUMNS_DEFAULTS, readColumnsOptions } from '../columns-options';

/** Widgets next to each other. In a narrow place the market decides what becomes of them. */
@Component({
  selector: 'layout-columns',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    <div
      [class]="['columns', options().onPhone]"
      [class.dividers]="options().dividers"
      [style.--gap]="gaps[options().gap]"
      [style.--tracks]="tracks()"
      [style.--tracks-between]="
        options().columns > 2 ? 'repeat(2, minmax(0, 1fr))' : null
      "
      [attr.data-previous]="'Previous' | text"
      [attr.data-next]="'Next' | text"
    >
      @for (item of items(); track item.id) {
        <div class="column">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './columns.scss',
})
export class Columns {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(COLUMNS_DEFAULTS, { transform: readColumnsOptions });

  protected readonly gaps = GAPS;
  protected readonly tracks = computed(() => {
    const { columns, split } = this.options();
    const wide = { equal: -1, first: 0, last: columns - 1 }[split];
    return Array.from(
      { length: columns },
      (_, index) => `minmax(0, ${index === wide ? 2 : 1}fr)`,
    ).join(' ');
  });
}
