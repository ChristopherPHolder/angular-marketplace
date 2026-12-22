import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSingleProductOptions } from '../single-product-options';

/** The product fills the first screen. One swipe later comes the story, the details unfold on request. */
@Component({
  selector: 'layout-landing-single-product-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './single-product-phone.html',
  styleUrl: './single-product-phone.scss',
})
export class SingleProductPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSingleProductOptions(this.options()),
  );
}
