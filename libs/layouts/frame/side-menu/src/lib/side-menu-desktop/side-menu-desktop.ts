import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideMenuOptions } from '../side-menu-options';

/** Header, menu and footer share one column at the side, which folds away with a button or Ctrl+B. */
@Component({
  selector: 'layout-frame-side-menu-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './side-menu-desktop.html',
  styleUrl: './side-menu-desktop.scss',
  host: {
    '(document:keydown.control.b)': 'toggleFromKeyboard($event)',
    '[attr.data-side]': 'settings().side',
    '[class.folded]': 'folded()',
  },
})
export class SideMenuDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSideMenuOptions(this.options()),
  );
  protected readonly folded = linkedSignal(() => this.settings().folded);

  protected toggleFromKeyboard(event: Event): void {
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
