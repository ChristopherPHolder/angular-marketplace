import {
  booleanAttribute,
  Component,
  contentChildren,
  effect,
  input,
  untracked,
} from '@angular/core';
import { AccordionItem } from '../accordion-item/accordion-item';

/** Sections that open and close under their headings. */
@Component({
  selector: 'ds-accordion',
  template: `<ng-content />`,
  styleUrl: './accordion.scss',
  host: { '[class.separated]': 'separated()' },
})
export class Accordion {
  /** Opening a section closes the one that was open. */
  readonly single = input(false, { transform: booleanAttribute });
  /** Every section is a card of its own instead of a row in a list. */
  readonly separated = input(false, { transform: booleanAttribute });

  private readonly items = contentChildren(AccordionItem);
  private lastOpen: readonly AccordionItem[] = [];

  constructor() {
    effect(() => {
      const open = this.items().filter((item) => item.open());
      if (this.single() && open.length > 1) {
        const newest = open.find((item) => !this.lastOpen.includes(item));
        untracked(() => this.keepOnly(newest ?? open[0], open));
      } else {
        this.lastOpen = open;
      }
    });
  }

  private keepOnly(kept: AccordionItem, open: readonly AccordionItem[]): void {
    for (const item of open) if (item !== kept) item.open.set(false);
  }
}
