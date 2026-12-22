import { NgTemplateOutlet } from '@angular/common';
import { Component, input, linkedSignal } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { SIDE_SHEET_OPTIONS } from '../side-sheet-options';

/**
 * A panel at the edge of the window, as if it had slid over the shop, with the
 * order pinned to its foot. On a phone it comes up from the bottom and can be
 * pulled up to the full height.
 */
@Component({
  selector: 'layout-checkout-side-sheet',
  imports: [NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './side-sheet.html',
  styleUrl: './side-sheet.scss',
  host: {
    '[attr.data-side]': 'options().side',
    '[attr.data-backdrop]': 'options().backdrop',
    '[class.tall]': 'tall()',
  },
})
export class SideSheet {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SIDE_SHEET_OPTIONS.standard, {
    transform: SIDE_SHEET_OPTIONS.read,
  });

  protected readonly tall = linkedSignal(() => this.options().tall);
}
