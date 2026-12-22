import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { readAccordionOptions } from '../accordion-options';
import { OpenParts } from '../open-parts';

let instances = 0;

/** Large rows. The name of an open part stays at the top while its text scrolls by. */
@Component({
  selector: 'layout-accordion-phone',
  imports: [NgTemplateOutlet],
  templateUrl: './accordion-phone.html',
  styleUrl: './accordion-phone.scss',
  host: { '[class.cards]': "settings().look === 'cards'" },
})
export class AccordionPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readAccordionOptions(this.options()),
  );
  protected readonly id = `layout-accordion-phone-${instances++}`;
  protected readonly parts = new OpenParts(this.items, this.settings);

  /**
   * Closing the part above moves everything up,
   * so bring the name that was tapped back when it went off the screen.
   */
  protected toggle(item: LayoutItem, heading: HTMLElement): void {
    this.parts.toggle(item.id);
    setTimeout(() => heading.scrollIntoView?.({ block: 'nearest' }));
  }
}
