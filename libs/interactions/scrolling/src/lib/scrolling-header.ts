import {
  DOCUMENT,
  DestroyRef,
  Directive,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  HeaderState,
  ScrollingChoice,
  headerAfter,
  scrolling,
} from './scrolling';

/**
 * For a header that sticks to the top. It styles `[data-header='small']` and
 * `[data-header='hidden']`, moving within `var(--motion)`. A header somebody is
 * using with the keyboard never hides.
 */
@Directive({
  selector: '[interactionScrollingHeader]',
  exportAs: 'interactionScrollingHeader',
  host: {
    '[attr.data-header]': 'state()',
    '(focusin)': 'isUsed.set(true)',
    '(focusout)': 'isUsed.set(false)',
  },
})
export class ScrollingHeader {
  private readonly interactions = inject(Interactions);
  private readonly view = inject(DOCUMENT).defaultView;

  /** Overrules what the market chose. */
  readonly given = input<ScrollingChoice | ''>('', {
    alias: 'interactionScrollingHeader',
  });

  private readonly scrolled = signal<HeaderState>('full');
  protected readonly isUsed = signal(false);
  readonly state = computed(() =>
    this.isUsed() && this.scrolled() === 'hidden' ? 'full' : this.scrolled(),
  );
  private from = 0;

  constructor() {
    const listening = new AbortController();
    inject(DestroyRef).onDestroy(() => listening.abort());
    afterNextRender(() => {
      this.from = this.view?.scrollY ?? 0;
      this.view?.addEventListener('scroll', () => this.scroll(), {
        passive: true,
        signal: listening.signal,
      });
    });
  }

  private scroll(): void {
    // Safari goes below 0 when the page bounces.
    const to = Math.max(0, this.view?.scrollY ?? 0);
    const choice = this.given() || this.interactions.choice(scrolling);
    const state = headerAfter(choice, this.from, to);
    if (!state) return;
    this.from = to;
    this.scrolled.set(state);
  }
}
