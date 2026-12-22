import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';

import { readSingleProductOptions } from '../single-product-options';

/** The product stands still on one half of the screen while its story moves past on the other. */
@Component({
  selector: 'layout-landing-single-product-desktop',
  imports: [NgTemplateOutlet, Reveal],
  templateUrl: './single-product-desktop.html',
  styleUrl: './single-product-desktop.scss',
  host: { '[attr.data-product-side]': 'settings().productSide' },
})
export class SingleProductDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSingleProductOptions(this.options()),
  );
}
