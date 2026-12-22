import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { DEFAULTS, readOptions } from '../one-page-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * Fill in on one half, check on the other. On a phone the order folds into a line
 * at the top, so the first field is in sight.
 */
@Component({
  selector: 'layout-checkout-one-page',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './one-page.html',
  styleUrl: './one-page.scss',
  host: {
    '[attr.data-summary-side]': 'options().summarySide',
    '[class.tinted]': 'options().tinted',
  },
})
export class OnePage {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly orderId = `layout-order-${count++}`;
}
