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
import { readSplitScreenOptions } from '../split-screen-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** The second half stays behind at the top while the page slides over it like a sheet of paper. */
@Component({
  selector: 'layout-frame-split-screen-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './split-screen-phone.html',
  styleUrl: './split-screen-phone.scss',
  host: { '(click)': 'closeAfterChoice($event)' },
})
export class SplitScreenPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSplitScreenOptions(this.options()),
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
