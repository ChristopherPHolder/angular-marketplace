import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TABS_OPTIONS } from '../tabs-options';

/**
 * A folder with tabs: the menu sits on the upper edge of the sheet that holds the
 * page. On a phone it is a strip to swipe through, on top or close to the thumb.
 */
@Component({
  selector: 'layout-personal-tabs',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  host: {
    '[attr.data-tabs-at]': 'options().tabsAt',
    '[attr.data-side]': 'options().side',
  },
})
export class Tabs {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(TABS_OPTIONS.standard, {
    transform: TABS_OPTIONS.read,
  });
}
