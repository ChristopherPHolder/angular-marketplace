import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readBottomTabsOptions } from '../bottom-tabs-options';

/** Like an app: the menu is a tab bar within reach of the thumb. */
@Component({
  selector: 'layout-frame-bottom-tabs-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './bottom-tabs-phone.html',
  styleUrl: './bottom-tabs-phone.scss',
  host: {
    '(window:scroll)': 'onScroll()',
    '[attr.data-bar]': 'settings().bar',
  },
})
export class BottomTabsPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readBottomTabsOptions(this.options()),
  );
  protected readonly tucked = signal(false);
  private scrolledTo = 0;

  protected onScroll(): void {
    const { scrollY } = window;
    const down = scrollY > this.scrolledTo && scrollY > 80;
    this.tucked.set(this.settings().hideOnScroll && down);
    this.scrolledTo = scrollY;
  }
}
