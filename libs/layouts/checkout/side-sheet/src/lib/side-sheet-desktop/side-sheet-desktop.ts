import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideSheetOptions } from '../side-sheet-options';

/** A panel at the edge of the window, as if it had slid over the shop. The order is pinned to its foot. */
@Component({
  selector: 'layout-checkout-side-sheet-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './side-sheet-desktop.html',
  styleUrl: './side-sheet-desktop.scss',
  host: {
    '[attr.data-side]': 'settings().side',
    '[attr.data-backdrop]': 'settings().backdrop',
  },
})
export class SideSheetDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSideSheetOptions(this.options()),
  );
}
