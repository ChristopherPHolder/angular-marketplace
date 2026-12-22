import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  viewChild,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readEmbeddedOptions } from '../embedded-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** One slim toolbar and the page. It measures the space it was given, not the window. */
@Component({
  selector: 'layout-frame-embedded-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './embedded-desktop.html',
  styleUrl: './embedded-desktop.scss',
  host: {
    '[attr.data-edge]': 'settings().edge',
    '(click)': 'closeAfterChoice($event)',
  },
})
export class EmbeddedDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readEmbeddedOptions(this.options()),
  );

  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');
  protected readonly menuId = `layout-menu-${count++}`;

  /** A menu that stays open after a choice would cover the new page. */
  protected closeAfterChoice(event: Event): void {
    if (event.target instanceof Element && event.target.closest('a')) {
      this.menu()?.nativeElement.togglePopover?.(false);
    }
  }
}
