import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';

import { readShopWindowOptions } from '../shop-window-options';

/** A wide window onto the street, and a counter that reaches into it. */
@Component({
  selector: 'layout-landing-shop-window-desktop',
  imports: [NgTemplateOutlet, Reveal],
  templateUrl: './shop-window-desktop.html',
  styleUrl: './shop-window-desktop.scss',
  host: { '[attr.data-hero-height]': 'settings().heroHeight' },
})
export class ShopWindowDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readShopWindowOptions(this.options()),
  );
}
