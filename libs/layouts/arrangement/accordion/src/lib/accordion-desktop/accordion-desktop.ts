import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  input,
  viewChildren,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readAccordionOptions } from '../accordion-options';
import { OpenParts } from '../open-parts';

let instances = 0;

/**
 * One or two columns of parts, with the arrow keys between their names
 * and a button that opens all of them, for reading or printing.
 */
@Component({
  selector: 'layout-accordion-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './accordion-desktop.html',
  styleUrl: './accordion-desktop.scss',
})
export class AccordionDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readAccordionOptions(this.options()),
  );
  protected readonly id = `layout-accordion-desktop-${instances++}`;
  protected readonly parts = new OpenParts(this.items, this.settings);
  private readonly names = viewChildren<ElementRef<HTMLElement>>('name');

  /** Split in two halves, so a part that opens doesn't move the other column. */
  protected readonly columns = computed(() => {
    const items = this.items();
    const half = Math.ceil(items.length / this.settings().columns);
    return [items.slice(0, half), items.slice(half)].filter(
      (column) => column.length,
    );
  });

  protected move(event: KeyboardEvent): void {
    const names = this.names().map((name) => name.nativeElement);
    const current = names.findIndex((name) => name === event.target);
    const next = {
      ArrowDown: (current + 1) % names.length,
      ArrowUp: (current - 1 + names.length) % names.length,
      Home: 0,
      End: names.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    names[next].focus();
  }
}
