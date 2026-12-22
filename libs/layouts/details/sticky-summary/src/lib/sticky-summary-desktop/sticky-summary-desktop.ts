import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readStickySummaryOptions } from '../sticky-summary-options';

/** Read as long as you like: summary and buttons travel along in a card of their own. */
@Component({
  selector: 'layout-details-sticky-summary-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './sticky-summary-desktop.html',
  styleUrl: './sticky-summary-desktop.scss',
  host: { '[attr.data-side]': 'settings().side' },
})
export class StickySummaryDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStickySummaryOptions(this.options()),
  );
}
