import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input, linkedSignal } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { SIDE_MENU_OPTIONS } from '../side-menu-options';

/**
 * Header, menu and footer share one column at the side, which folds away with a
 * button or Ctrl+B. On a phone the page moves aside to show the menu.
 */
@Component({
  selector: 'layout-frame-side-menu',
  imports: [Button, Icon, NgTemplateOutlet, PhoneSheet, SkipLink, TextPipe],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss',
  host: {
    '(document:keydown.control.b)': 'foldFromKeyboard($event)',
    '[attr.data-side]': 'options().side',
    '[class.folded]': 'folded()',
  },
})
export class SideMenu {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SIDE_MENU_OPTIONS.standard, {
    transform: SIDE_MENU_OPTIONS.read,
  });

  protected readonly menuId = inject(UniqueIds).next('layout-menu');
  protected readonly folded = linkedSignal(() => this.options().folded);

  protected foldFromKeyboard(event: Event): void {
    // In a text, Ctrl+B makes it bold.
    if (
      event.target instanceof Element &&
      event.target.closest('input, textarea, [contenteditable]')
    )
      return;
    event.preventDefault();
    this.folded.update((folded) => !folded);
  }
}
