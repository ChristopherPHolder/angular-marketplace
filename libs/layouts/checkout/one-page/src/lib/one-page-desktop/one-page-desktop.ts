import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readOnePageOptions } from '../one-page-options';

/** Fill in on one half, check on the other. The half with the order is tinted up to the edge of the window. */
@Component({
  selector: 'layout-checkout-one-page-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './one-page-desktop.html',
  styleUrl: './one-page-desktop.scss',
  host: { '[attr.data-summary-side]': 'settings().summarySide' },
})
export class OnePageDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readOnePageOptions(this.options()),
  );
}
