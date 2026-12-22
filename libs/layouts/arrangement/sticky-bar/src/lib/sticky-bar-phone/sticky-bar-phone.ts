import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DOCUMENT,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceOnPage } from '../place-on-page';
import { readStickyBarOptions } from '../sticky-bar-options';

let instances = 0;

/** Room for a widget or two within reach of the thumb. The others open above them. */
@Component({
  selector: 'layout-sticky-bar-phone',
  imports: [NgTemplateOutlet, PlaceOnPage, TextPipe],
  templateUrl: './sticky-bar-phone.html',
  styleUrl: './sticky-bar-phone.scss',
  host: { '(window:scroll)': 'follow()' },
})
export class StickyBarPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStickyBarOptions(this.options()),
  );
  protected readonly id = `layout-sticky-bar-${instances++}`;
  protected readonly shown = computed(() =>
    this.items().slice(0, this.settings().shownOnPhone),
  );
  protected readonly more = computed(() =>
    this.items().slice(this.settings().shownOnPhone),
  );
  protected readonly isOpen = signal(false);
  protected readonly isClosed = signal(false);
  protected readonly isAway = signal(false);
  private readonly window = inject(DOCUMENT).defaultView;
  private lastScroll = 0;

  protected follow(): void {
    const scrollY = this.window?.scrollY ?? 0;
    const isDown = scrollY > this.lastScroll;
    // Fingers tremble, so small movements don't count.
    if (Math.abs(scrollY - this.lastScroll) < 8) return;
    this.lastScroll = scrollY;
    this.isAway.set(
      isDown && this.settings().hideOnScrollDown && !this.isOpen(),
    );
  }
}
