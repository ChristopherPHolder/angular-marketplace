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
import { readDistractionFreeOptions } from '../distraction-free-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** One quiet column in the middle. Whatever is around it stays grey until somebody reaches for it. */
@Component({
  selector: 'layout-frame-distraction-free-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './distraction-free-desktop.html',
  styleUrl: './distraction-free-desktop.scss',
  host: {
    '[attr.data-width]': 'settings().width',
    '(click)': 'closeAfterChoice($event)',
  },
})
export class DistractionFreeDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDistractionFreeOptions(this.options()),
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
