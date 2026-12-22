import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { DEFAULTS, readOptions } from '../immersive-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * The page fills the window up to its edges. Header, menu button and extra panel
 * float on top of it, and the menu covers all of it.
 */
@Component({
  selector: 'layout-frame-immersive',
  imports: [Button, Icon, NgTemplateOutlet, PhoneSheet, SkipLink, TextPipe],
  templateUrl: './immersive.html',
  styleUrl: './immersive.scss',
  host: {
    '(window:scroll)': 'scrolled.set(isScrolled())',
    '[attr.data-header]': 'options().header',
  },
})
export class Immersive {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly menuId = `layout-menu-${count++}`;
  protected readonly scrolled = signal(false);

  protected isScrolled(): boolean {
    return window.scrollY > 24;
  }
}
