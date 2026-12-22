import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readAccordionOptions } from '../accordion-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** Three parts, one open at a time. Their headings stay on the screen, so nobody loses the way. */
@Component({
  selector: 'layout-checkout-accordion-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './accordion-phone.html',
  styleUrl: './accordion-phone.scss',
  host: { '[class.numbered]': 'settings().numbered' },
})
export class AccordionPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readAccordionOptions(this.options()),
  );
  /** Browsers close the other parts with the same name by themselves. */
  protected readonly name = `layout-checkout-${count++}`;
}
