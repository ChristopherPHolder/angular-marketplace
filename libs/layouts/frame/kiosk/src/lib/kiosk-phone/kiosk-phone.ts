import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readKioskOptions } from '../kiosk-options';

/** A handheld in a shop: the menu takes the bottom of the screen, and only the page moves. */
@Component({
  selector: 'layout-frame-kiosk-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './kiosk-phone.html',
  styleUrl: './kiosk-phone.scss',
  host: { '[attr.data-size]': 'settings().size' },
})
export class KioskPhone {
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
