import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SkipLink } from '@marketplace/design-system/link';
import { BOTTOM_TABS_OPTIONS } from '../bottom-tabs-options';

/**
 * Like an app: the menu is a tab bar within reach of the thumb. On a large screen
 * the same tabs stand upright in a slim rail, so the page keeps its full height.
 */
@Component({
  selector: 'layout-frame-bottom-tabs',
  imports: [NgTemplateOutlet, SkipLink, TextPipe],
  templateUrl: './bottom-tabs.html',
  styleUrl: './bottom-tabs.scss',
  host: {
    '(window:scroll)': 'onScroll()',
    '[attr.data-bar]': 'options().bar',
    '[attr.data-rail]': 'options().rail',
  },
})
export class BottomTabs {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(BOTTOM_TABS_OPTIONS.standard, {
    transform: BOTTOM_TABS_OPTIONS.read,
  });

  protected readonly tucked = signal(false);
  private scrolledTo = 0;

  protected onScroll(): void {
    const { scrollY } = window;
    const down = scrollY > this.scrolledTo && scrollY > 80;
    this.tucked.set(this.options().hideOnScroll && down);
    this.scrolledTo = scrollY;
  }
}
