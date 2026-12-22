import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SINGLE_PRODUCT_OPTIONS } from '../single-product-options';

/**
 * The product stands still on one half of the screen while its story moves past
 * on the other. On a phone it fills the first screen, and the story follows.
 */
@Component({
  selector: 'layout-landing-single-product',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './single-product.html',
  styleUrl: './single-product.scss',
  host: { '[attr.data-product-side]': 'options().productSide' },
})
export class SingleProduct {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SINGLE_PRODUCT_OPTIONS.standard, {
    transform: SINGLE_PRODUCT_OPTIONS.read,
  });
}
