import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';

import { readShopWindowOptions } from '../shop-window-options';

/** The window stays where it is while the shop slides over it. */
@Component({
  selector: 'layout-landing-shop-window-phone',
  imports: [NgTemplateOutlet, Reveal],
  templateUrl: './shop-window-phone.html',
  styleUrl: './shop-window-phone.scss',
  host: { '[attr.data-hero-height]': 'settings().heroHeight' },
})
export class ShopWindowPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readShopWindowOptions(this.options()),
  );
}
