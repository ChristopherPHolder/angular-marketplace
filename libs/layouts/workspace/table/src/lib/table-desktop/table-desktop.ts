import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTableOptions } from '../table-options';

/** Rows as far as the window goes. The chosen one opens in a panel below, so no column gets narrower. */
@Component({
  selector: 'layout-workspace-table-desktop',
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
  protected readonly detailOpen = linkedSignal(
    () => this.settings().detailOpen,
  );
}
