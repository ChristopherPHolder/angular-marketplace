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
import { HeaderState, ScrollingChoice, scrolling } from '../scrolling';

/**
 * For a header that sticks to the top: `<header interactionScrollingHeader>`.
 * It hides by itself, within `var(--motion)`. To shrink, it styles
 * `[data-header='small']`, because only it knows what it can do without. A
 * header somebody uses with the keyboard never hides.
 */
@Directive({
  selector: '[interactionScrollingHeader]',
  exportAs: 'interactionScrollingHeader',
  host: {
    '[attr.data-header]': 'state()',
    '[style.translate]': "state() === 'hidden' ? '0 -100%' : null",
    '[style.transition]': "slides() ? 'translate var(--motion)' : null",
    '(focusin)': 'isUsed.set(true)',
    '(focusout)': 'isUsed.set(false)',
  },
})
export class ScrollingHeader {
  private readonly interactions = inject(Interactions);
  private readonly view = inject(DOCUMENT).defaultView;

  /** Overrules what the market chose. */
  readonly interactionScrollingHeader = input<ScrollingChoice | ''>('');

  private readonly choice = computed(
    () =>
      this.interactionScrollingHeader() || this.interactions.choice(scrolling),
  );
  private readonly scrolled = signal<HeaderState>('full');
  protected readonly isUsed = signal(false);
  readonly state = computed(() =>
    this.isUsed() && this.scrolled() === 'hidden' ? 'full' : this.scrolled(),
  );
  protected readonly slides = computed(
    () => this.choice() === 'hide-header-on-the-way-down',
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
    const state = headerAfter(this.choice(), this.from, to);
    if (!state) return;
    this.from = to;
    this.scrolled.set(state);
  }
}

/** Up to here the header is part of the top of the page. In pixels. */
const TOP = 80;
/** Fingers tremble, and pages bounce at their ends. */
const NOISE = 8;

/**
 * How the header should be after scrolling. `undefined` means the movement was
 * too small to tell, so remember `from` and wait for more.
 */
function headerAfter(
  choice: ScrollingChoice,
  from: number,
  to: number,
): HeaderState | undefined {
  if (choice === 'shrinking-header') return to > TOP ? 'small' : 'full';
  if (choice !== 'hide-header-on-the-way-down' || to <= TOP) return 'full';
  if (Math.abs(to - from) < NOISE) return undefined;
  return to > from ? 'hidden' : 'full';
}
