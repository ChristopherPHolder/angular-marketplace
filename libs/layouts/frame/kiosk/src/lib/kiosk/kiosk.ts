import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { KIOSK_OPTIONS } from '../kiosk-options';

/**
 * A screen on a wall or a counter. Nothing leaves its place, and every target is
 * large enough for a finger. On a handheld the menu takes the bottom.
 */
@Component({
  selector: 'layout-frame-kiosk',
  imports: [Button, Icon, NgTemplateOutlet, SkipLink, TextPipe],
  templateUrl: './kiosk.html',
  styleUrl: './kiosk.scss',
  host: { '[attr.data-size]': 'options().size' },
})
export class Kiosk {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(KIOSK_OPTIONS.standard, {
    transform: KIOSK_OPTIONS.read,
  });

  protected scroll(pane: HTMLElement, pages: number): void {
    pane.scrollBy?.({
      top: pages * pane.clientHeight * 0.8,
      behavior: 'smooth',
    });
  }
}
