import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

/**
 * The part that scrolls. People swipe it, which the browser does by itself.
 * This knows which widget is in front, for the buttons, and can move on by itself.
 */
@Directive({
  selector: '[layoutSwiperTrack]',
  exportAs: 'layoutSwiperTrack',
  host: {
    tabindex: '0',
    '(scroll)': 'settle()',
    '(pointerenter)': 'held.set(true)',
    '(pointerleave)': 'held.set(false)',
    '(focusin)': 'held.set(true)',
    '(focusout)': 'held.set(false)',
  },
})
export class SwiperTrack {
  readonly count = input.required<number>();
  readonly perView = input.required<number>();
  readonly everySeconds = input(0);

  private readonly track: HTMLElement = inject(ElementRef).nativeElement;
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly position = signal(0);
  /** What really fits, which is less than asked for in a narrow place. */
  private readonly fitting = signal<number | undefined>(undefined);
  private settling?: ReturnType<typeof setTimeout>;

  readonly visible = computed(() =>
    Math.max(1, Math.floor(this.fitting() ?? this.perView())),
  );
  readonly last = computed(() => Math.max(0, this.count() - this.visible()));
  readonly current = computed(() => Math.min(this.position(), this.last()));
  readonly movesByItself = computed(
    () => this.everySeconds() > 0 && this.last() > 0,
  );
  readonly playing = signal(true);
  protected readonly held = signal(false);

  constructor() {
    afterRenderEffect(() => {
      this.count();
      this.perView();
      this.measure();
    });
    afterRenderEffect((onCleanup) => {
      if (!this.movesByItself() || !this.playing() || this.held()) return;
      if (this.wantsLessMotion()) return this.playing.set(false);
      const timer = setInterval(
        () => this.go(this.current() === this.last() ? 0 : this.current() + 1),
        this.everySeconds() * 1000,
      );
      onCleanup(() => clearInterval(timer));
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.settling));
  }

  go(to: number): void {
    const index = Math.min(this.last(), Math.max(0, to));
    this.position.set(index);
    const slide = this.track.children[index];
    // Only sideways: scrollIntoView() would also move the page. Missing in tests.
    if (slide) this.track.scrollBy?.({ left: this.distanceTo(slide) });
  }

  protected settle(): void {
    clearTimeout(this.settling);
    this.settling = setTimeout(() => {
      this.measure();
      const distances = [...this.track.children].map((slide) =>
        Math.abs(this.distanceTo(slide)),
      );
      this.position.set(distances.indexOf(Math.min(...distances)));
    }, 120);
  }

  private measure(): void {
    const slide = this.track.firstElementChild?.getBoundingClientRect().width;
    if (slide) this.fitting.set((this.track.clientWidth + 1) / slide);
  }

  /** From the side reading starts, which is the right in some languages. */
  private distanceTo(slide: Element): number {
    const side =
      this.window?.getComputedStyle(this.track).direction === 'rtl'
        ? 'right'
        : 'left';
    return (
      slide.getBoundingClientRect()[side] -
      this.track.getBoundingClientRect()[side]
    );
  }

  private wantsLessMotion(): boolean {
    const query = '(prefers-reduced-motion: reduce)';
    return this.window?.matchMedia?.(query).matches ?? false;
  }
}
