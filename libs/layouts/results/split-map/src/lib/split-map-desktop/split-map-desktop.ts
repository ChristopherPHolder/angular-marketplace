import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSplitMapOptions } from '../split-map-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** List and map side by side, each as tall as the window. Only the list scrolls. */
@Component({
  selector: 'layout-results-split-map-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './split-map-desktop.html',
  styleUrl: './split-map-desktop.scss',
  host: { '[attr.data-map-side]': 'settings().mapSide' },
})
export class SplitMapDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSplitMapOptions(this.options()),
  );
  protected readonly filtersId = `layout-filters-${count++}`;
}
