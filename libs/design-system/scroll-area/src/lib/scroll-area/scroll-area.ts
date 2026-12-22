import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

/** Scrollbars are never exact to the pixel, least of all on a zoomed page. */
const TOLERANCE = 2;

/**
 * Scrolls what doesn't fit, and fades out the edges behind which there is more.
 * Give it a height, or a parent with one, to scroll up and down.
 */
@Component({
  selector: 'ds-scroll-area',
  template: `
    <div
      #viewport
      class="viewport"
      [attr.role]="label() ? 'region' : null"
      [attr.aria-label]="label()"
      [attr.tabindex]="overflows() ? 0 : null"
      [class.more-before]="hasMoreBefore()"
      [class.more-after]="hasMoreAfter()"
      (scroll)="measure()"
    >
      <div #content class="content"><ng-content /></div>
    </div>
  `,
  styleUrl: './scroll-area.scss',
  host: { '[class]': 'orientation()' },
})
export class ScrollArea {
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  /** What is inside, for screen readers. */
  readonly label = input<string>();
  /** How many pixels before the end `reachedEnd` fires. */
  readonly endMargin = input(200);
  /**
   * The end is close: the moment to load more. It fires again once the content grew,
   * also when it is still too short to scroll.
   */
  readonly reachedEnd = output<void>();

  protected readonly hasMoreBefore = signal(false);
  protected readonly hasMoreAfter = signal(false);
  /** The keyboard only stops here when there is something to scroll. */
  protected readonly overflows = signal(false);

  private readonly viewport =
    viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly content =
    viewChild.required<ElementRef<HTMLElement>>('content');
  private lengthAtEnd = -1;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.measure());
      observer.observe(this.viewport().nativeElement);
      observer.observe(this.content().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected measure(): void {
    const { before, length, visible } = this.readPosition();
    const after = length - visible - before;
    this.overflows.set(length - visible > TOLERANCE);
    this.hasMoreBefore.set(before > TOLERANCE);
    this.hasMoreAfter.set(after > TOLERANCE);

    if (after <= this.endMargin() && length !== this.lengthAtEnd) {
      this.lengthAtEnd = length;
      this.reachedEnd.emit();
    }
  }

  private readPosition(): { before: number; length: number; visible: number } {
    const element = this.viewport().nativeElement;
    return this.orientation() === 'vertical'
      ? {
          before: element.scrollTop,
          length: element.scrollHeight,
          visible: element.clientHeight,
        }
      : {
          // Negative where people read from the right.
          before: Math.abs(element.scrollLeft),
          length: element.scrollWidth,
          visible: element.clientWidth,
        };
  }
}
