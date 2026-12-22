import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { Modal } from '@marketplace/design-system/dialog';
import {
  DRAWER_DEFAULTS,
  DRAWER_WIDTHS,
  readDrawerOptions,
} from '../drawer-options';

/**
 * A button that opens a panel from the side. On a phone the same panel is a sheet
 * from below, with a handle to swipe it away. Its widgets are always in the page,
 * for search engines and to remember what people did in them.
 */
@Component({
  selector: 'layout-drawer',
  imports: [Modal, NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './drawer.html',
  styleUrl: './drawer.scss',
})
export class Drawer {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(DRAWER_DEFAULTS, { transform: readDrawerOptions });

  protected readonly widths = DRAWER_WIDTHS;
  protected readonly isOpen = signal(false);
  /** How far a finger pulled the sheet down. */
  protected readonly pulled = signal(0);
  protected readonly label = computed(
    () => this.options().label || this.items()[0]?.label,
  );
}
