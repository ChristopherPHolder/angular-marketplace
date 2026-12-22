import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DOCUMENT,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceOnPage } from '../place-on-page';
import {
  STICKY_BAR_DEFAULTS,
  readStickyBarOptions,
} from '../sticky-bar-options';

/**
 * A low bar over the full width, with all widgets in one row. A phone has room for one
 * or two, within reach of the thumb. The others open above them.
 */
@Component({
  selector: 'layout-sticky-bar',
  imports: [NgTemplateOutlet, PlaceOnPage, TextPipe],
  templateUrl: './sticky-bar.html',
  styleUrl: './sticky-bar.scss',
  host: { '(window:scroll)': 'follow()' },
})
export class StickyBar {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(STICKY_BAR_DEFAULTS, {
    transform: readStickyBarOptions,
  });

  protected readonly isOpen = signal(false);
  protected readonly isClosed = signal(false);
  protected readonly isAway = signal(false);
  /** What a phone only shows after "More". */
  protected readonly extras = computed(() =>
    this.items()
      .filter(({ only }) => only !== 'desktop')
      .slice(this.options().shownOnPhone),
  );
  private readonly window = inject(DOCUMENT).defaultView;
  private lastScroll = 0;

  protected follow(): void {
    const scrollY = this.window?.scrollY ?? 0;
    const isDown = scrollY > this.lastScroll;
    // Fingers tremble, so small movements don't count.
    if (Math.abs(scrollY - this.lastScroll) < 8) return;
    this.lastScroll = scrollY;
    this.isAway.set(
      isDown && this.options().hideOnScrollDown && !this.isOpen(),
    );
  }
}
