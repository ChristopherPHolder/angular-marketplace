import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTableOptions } from '../table-options';

/** The table scrolls sideways under a summary that stays put. Filters and map unfold above it. */
@Component({
  selector: 'layout-results-table-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './table-phone.html',
  styleUrl: './table-phone.scss',
  host: { '[attr.data-density]': 'settings().density' },
})
export class TablePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTableOptions(this.options()),
  );
}
