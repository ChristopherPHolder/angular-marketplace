import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { DEFAULTS, readOptions } from '../shop-window-options';

/**
 * A wide window onto the street, and a counter that reaches into it. On a phone
 * the window stays where it is while the shop slides over it.
 */
@Component({
  selector: 'layout-landing-shop-window',
  imports: [NgTemplateOutlet, Reveal],
  templateUrl: './shop-window.html',
  styleUrl: './shop-window.scss',
  host: {
    '[attr.data-hero-height]': 'options().heroHeight',
    '[attr.data-extra]': 'options().extra',
  },
})
export class ShopWindow {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });
}
