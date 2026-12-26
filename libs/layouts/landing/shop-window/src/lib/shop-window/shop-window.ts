import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { SHOP_WINDOW_OPTIONS } from '../shop-window-options';

/**
 * A wide window onto the street, and a counter that stands on its sill. The
 * sill is all the counter covers: nobody knows how tall the window is.
 */
@Component({
  selector: 'layout-landing-shop-window',
  imports: [NgTemplateOutlet, Reveal],
  templateUrl: './shop-window.html',
  styleUrl: './shop-window.scss',
  host: {
    '[attr.data-hero-height]': 'options().heroHeight',
    '[attr.data-ground]': 'options().ground',
    '[attr.data-extra]': 'options().extra',
  },
})
export class ShopWindow {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SHOP_WINDOW_OPTIONS.standard, {
    transform: SHOP_WINDOW_OPTIONS.read,
  });
}
