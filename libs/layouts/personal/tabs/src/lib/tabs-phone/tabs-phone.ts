import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTabsOptions } from '../tabs-options';

/** The parts of the account are tabs to swipe through, under the header or close to the thumb. */
@Component({
  selector: 'layout-personal-tabs-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tabs-phone.html',
  styleUrl: './tabs-phone.scss',
  host: { '[attr.data-tabs-at]': 'settings().tabsAt' },
})
export class TabsPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() => readTabsOptions(this.options()));
}
