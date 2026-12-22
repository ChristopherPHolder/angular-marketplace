import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { ACCORDION_OPTIONS } from '../accordion-options';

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
  readonly options = input(ACCORDION_OPTIONS.standard, {
    transform: ACCORDION_OPTIONS.read,
  });

  /** Browsers close the other parts with the same name by themselves. */
  protected readonly name = inject(UniqueIds).next('layout-checkout');
}
