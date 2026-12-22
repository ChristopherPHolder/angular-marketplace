import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readStepsOptions } from '../steps-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** One step fills the screen. How far you are is always at the top, the order comes up from the bottom. */
@Component({
  selector: 'layout-checkout-steps-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './steps-phone.html',
  styleUrl: './steps-phone.scss',
})
export class StepsPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStepsOptions(this.options()),
  );
  protected readonly orderId = `layout-order-${count++}`;
}
