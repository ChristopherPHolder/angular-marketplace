import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readBottomTabsOptions } from '../bottom-tabs-options';

/** The tabs stand upright in a slim rail, so the page keeps its full height. */
@Component({
  selector: 'layout-frame-bottom-tabs-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './bottom-tabs-desktop.html',
  styleUrl: './bottom-tabs-desktop.scss',
  host: { '[attr.data-rail]': 'settings().rail' },
})
export class BottomTabsDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readBottomTabsOptions(this.options()),
  );
}
