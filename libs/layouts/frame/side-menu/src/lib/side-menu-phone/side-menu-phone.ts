import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideMenuOptions } from '../side-menu-options';

/** The page itself moves aside and shows the menu that was underneath it all along. */
@Component({
  selector: 'layout-frame-side-menu-phone',
  imports: [NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './side-menu-phone.html',
  styleUrl: './side-menu-phone.scss',
  host: {
    '(document:keydown.escape)': 'open.set(false)',
    '(click)': 'closeAfterChoice($event)',
    '[attr.data-side]': 'settings().side',
  },
})
export class SideMenuPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSideMenuOptions(this.options()),
  );
  protected readonly open = signal(false);

  protected closeAfterChoice(event: Event): void {
    if (event.target instanceof Element && event.target.closest('.menu a')) {
      this.open.set(false);
    }
  }
}
