import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTableOptions } from '../table-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** For people who compare for a living: as many rows as fit, in a frame that fills the window. */
@Component({
  selector: 'layout-results-table-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './table-desktop.html',
  styleUrl: './table-desktop.scss',
  host: { '[attr.data-density]': 'settings().density' },
})
export class TableDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTableOptions(this.options()),
  );
  protected readonly filtersId = `layout-filters-${count++}`;
}
