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
import { readHeaderAndFooterOptions } from '../header-and-footer-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** A bar with a menu button. The menu comes in from the left, everything else is one column. */
@Component({
  selector: 'layout-frame-header-and-footer-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './header-and-footer-phone.html',
  styleUrl: './header-and-footer-phone.scss',
  host: { '(click)': 'closeAfterChoice($event)' },
})
export class HeaderAndFooterPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readHeaderAndFooterOptions(this.options()),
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
