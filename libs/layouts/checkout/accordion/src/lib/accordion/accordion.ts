import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DEFAULTS, readOptions } from '../accordion-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * A stack of cards in the middle of the page, one open at a time. On a phone they
 * reach the edges, and their headings stay on the screen, so nobody loses the way.
 */
@Component({
  selector: 'layout-checkout-accordion',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
  host: { '[class.numbered]': 'options().numbered' },
})
export class Accordion {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  /** Browsers close the other parts with the same name by themselves. */
  protected readonly name = `layout-checkout-${count++}`;
}
