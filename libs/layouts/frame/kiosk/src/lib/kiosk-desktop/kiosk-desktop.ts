import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readKioskOptions } from '../kiosk-options';

/** A screen on a wall or a counter. Nothing leaves its place, and every target is large enough for a finger. */
@Component({
  selector: 'layout-frame-kiosk-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './kiosk-desktop.html',
  styleUrl: './kiosk-desktop.scss',
  host: { '[attr.data-size]': 'settings().size' },
})
export class KioskDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readKioskOptions(this.options()),
  );
  protected scroll(pane: HTMLElement, pages: number): void {
    pane.scrollBy?.({
      top: pages * pane.clientHeight * 0.8,
      behavior: 'smooth',
    });
  }
}
