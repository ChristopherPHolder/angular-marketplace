import { NgTemplateOutlet } from '@angular/common';
import { Component, input, linkedSignal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SPLIT_MAP_OPTIONS } from '../split-map-options';

/** Where the sheet goes from where it is: down, up. */
const NEXT = {
  peek: ['peek', 'half'],
  half: ['peek', 'full'],
  full: ['half', 'full'],
} as const;

/**
 * List and map side by side, and only the list scrolls. On a phone the map is the
 * page, and the list a sheet over it that can be pulled up or pushed away.
 */
@Component({
  selector: 'layout-results-split-map',
  imports: [
    Button,
    Icon,
    NgTemplateOutlet,
    Only,
    PhoneSheet,
    SwipeArea,
    TextPipe,
  ],
  templateUrl: './split-map.html',
  styleUrl: './split-map.scss',
  host: {
    '[attr.data-map-side]': 'options().mapSide',
    '[attr.data-sheet]': 'sheet()',
    '[style.--share]': 'options().mapShare',
  },
})
export class SplitMap {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SPLIT_MAP_OPTIONS.standard, {
    transform: SPLIT_MAP_OPTIONS.read,
  });

  protected readonly sheet = linkedSignal(() => this.options().sheet);

  protected pull(up: boolean): void {
    this.sheet.update((sheet) => NEXT[sheet][up ? 1 : 0]);
  }
}
