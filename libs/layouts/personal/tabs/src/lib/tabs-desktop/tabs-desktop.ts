import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTabsOptions } from '../tabs-options';

/** A folder with tabs: the menu sits on the upper edge of the sheet that holds the page. */
@Component({
  selector: 'layout-personal-tabs-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tabs-desktop.html',
  styleUrl: './tabs-desktop.scss',
  host: { '[attr.data-side]': 'settings().side' },
})
export class TabsDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() => readTabsOptions(this.options()));
}
