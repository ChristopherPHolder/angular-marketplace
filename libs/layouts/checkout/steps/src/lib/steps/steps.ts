import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { DEFAULTS, readOptions } from '../steps-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * Where you are on the left, what to do in the middle, what you get on the right.
 * On a phone one step fills the screen, and the order comes up from the bottom.
 */
@Component({
  selector: 'layout-checkout-steps',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './steps.html',
  styleUrl: './steps.scss',
  host: {
    '[attr.data-progress]': 'options().progress',
    '[class.on-card]': 'options().card',
  },
})
export class Steps {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly orderId = `layout-order-${count++}`;
}
