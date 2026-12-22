import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readImmersiveOptions } from '../immersive-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** The page fills the screen up to its edges. Header, menu button and extra panel float on top of it. */
@Component({
  selector: 'layout-frame-immersive-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './immersive-phone.html',
  styleUrl: './immersive-phone.scss',
  host: {
    '(window:scroll)': 'scrolled.set(isScrolled())',
    '[attr.data-header]': 'settings().header',
    '(click)': 'closeAfterChoice($event)',
  },
})
export class ImmersivePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readImmersiveOptions(this.options()),
  );

  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');
  protected readonly menuId = `layout-menu-${count++}`;

  /** A menu that stays open after a choice would cover the new page. */
  protected closeAfterChoice(event: Event): void {
    if (event.target instanceof Element && event.target.closest('a')) {
      this.menu()?.nativeElement.togglePopover?.(false);
    }
  }

  protected readonly scrolled = signal(false);

  protected isScrolled(): boolean {
    return window.scrollY > 24;
  }
}
