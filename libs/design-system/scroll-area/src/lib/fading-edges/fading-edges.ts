import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

/** Scrollbars are never exact to the pixel, least of all on a zoomed page. */
const TOLERANCE = 2;

/** How far something is scrolled, in pixels. */
export interface ScrollPosition {
  readonly before: number;
  readonly after: number;
  readonly length: number;
}

/**
 * Fades out the edges of something that scrolls, as long as there is more
 * behind them. What is inside is as long as it wants to be.
 */
@Directive({
  selector: '[dsFadingEdges]',
  exportAs: 'dsFadingEdges',
  host: {
    '[style.mask-image]': 'mask()',
    '(scroll)': 'measure()',
  },
})
export class FadingEdges {
  readonly orientation = input<'vertical' | 'horizontal'>('horizontal');
  /** After every move, and whenever the size of anything changes. */
  readonly moved = output<ScrollPosition>();

  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly hasMoreBefore = signal(false);
  private readonly hasMoreAfter = signal(false);
  private readonly direction = signal('');

  /** Whether there is anything to scroll. */
  readonly overflows = computed(
    () => this.hasMoreBefore() || this.hasMoreAfter(),
  );

  /** Only how solid the mask is matters, not its color. */
  protected readonly mask = computed(() => {
    if (!this.overflows()) return null;
    const fade = (isNeeded: boolean) =>
      isNeeded ? 'calc(var(--space) * 6)' : '0px';
    return `linear-gradient(${this.direction()}, transparent, black ${fade(this.hasMoreBefore())}, black calc(100% - ${fade(this.hasMoreAfter())}), transparent)`;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.measure());
      const observeAll = () => {
        observer.observe(this.element);
        for (const child of this.element.children) observer.observe(child);
      };
      observeAll();
      const newcomers = new MutationObserver(observeAll);
      newcomers.observe(this.element, { childList: true });
      destroyRef.onDestroy(() => {
        observer.disconnect();
        newcomers.disconnect();
      });
    });
  }

  /**
   * Scrolls sideways until something inside is in the middle, or as close to it
   * as the ends allow. The page around it stays where it is.
   */
  show(one: Element | null | undefined): void {
    if (!one) return;
    this.element.scrollLeft += middleOf(one) - middleOf(this.element);
  }

  protected measure(): void {
    const { before, length, visible } = this.readPosition();
    const after = length - visible - before;
    this.hasMoreBefore.set(before > TOLERANCE);
    this.hasMoreAfter.set(after > TOLERANCE);
    this.moved.emit({ before, after, length });
  }

  private readPosition(): { before: number; length: number; visible: number } {
    if (this.orientation() === 'vertical') {
      this.direction.set('to bottom');
      return {
        before: this.element.scrollTop,
        length: this.element.scrollHeight,
        visible: this.element.clientHeight,
      };
    }
    const isFromTheRight = getComputedStyle(this.element).direction === 'rtl';
    this.direction.set(isFromTheRight ? 'to left' : 'to right');
    return {
      // Negative where people read from the right.
      before: Math.abs(this.element.scrollLeft),
      length: this.element.scrollWidth,
      visible: this.element.clientWidth,
    };
  }
}

function middleOf(element: Element): number {
  const { left, width } = element.getBoundingClientRect();
  return left + width / 2;
}
