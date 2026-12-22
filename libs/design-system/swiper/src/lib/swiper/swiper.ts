import {
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  linkedSignal,
  model,
  numberAttribute,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import {
  SLIDE_POSITIONS,
  SlidePositions,
  SwiperSlide,
} from '../swiper-slide/swiper-slide';

/** With more pages than this, dots become too small to aim at and turn into a count. */
const MOST_DOTS = 8;

/**
 * Slides next to each other, moved by the browser's own scrolling.
 * Everything else here only follows that scrolling or asks for it.
 */
@Component({
  selector: 'ds-swiper',
  templateUrl: './swiper.html',
  styleUrl: './swiper.scss',
  host: {
    '[style.--_items]': 'itemsPerView()',
    '[style.--_items-wide]': 'itemsPerViewWide() ?? itemsPerView()',
    '[style.--_gap]': 'gap()',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
  },
  providers: [{ provide: SLIDE_POSITIONS, useExisting: Swiper }],
})
export class Swiper implements SlidePositions {
  /** What the slides are, for people who can't see them. */
  readonly label = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();

  /** A fraction such as `1.2` shows that there is more to swipe to. */
  readonly itemsPerView = input(1, { transform: numberAttribute });
  /** The same when the swiper has room, from 640px wide. */
  readonly itemsPerViewWide = input<number>();
  /** Any CSS length. */
  readonly gap = input('calc(var(--space) * 4)');

  readonly arrows = input(true, { transform: booleanAttribute });
  readonly dots = input(true, { transform: booleanAttribute });
  /** Continue with the first slide after the last. */
  readonly loop = input(false, { transform: booleanAttribute });

  /** Milliseconds each view is shown. `0` leaves moving to the person. */
  readonly autoplay = input(0, { transform: numberAttribute });
  readonly pauseLabel = input<string>();
  readonly playLabel = input<string>();

  /** The first slide in view, counted from 0. */
  readonly current = model(0);

  private readonly window = inject(DOCUMENT).defaultView;
  private readonly allSlides = contentChildren(SwiperSlide);
  /** Slides that CSS hides at this size. Known once there is a layout to measure. */
  private readonly hiddenSlides = signal<ReadonlySet<SwiperSlide>>(new Set(), {
    equal: (a, b) => a.size === b.size && [...a].every((slide) => b.has(slide)),
  });
  /** The ones there are to see. Everything here counts only these. */
  private readonly slides = computed(() =>
    this.allSlides().filter((slide) => !this.hiddenSlides().has(slide)),
  );
  private readonly viewport =
    viewChild.required<ElementRef<HTMLElement>>('viewport');

  protected readonly id = inject(UniqueIds).next('ds-swiper');
  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected readonly stopped = signal(false);

  /** How many whole slides fit. Measured once there is a layout to measure. */
  private readonly visible = linkedSignal(() =>
    Math.max(1, Math.floor(this.itemsPerView())),
  );
  private readonly lastStart = computed(() =>
    Math.max(0, this.slides().length - this.visible()),
  );
  protected readonly atStart = computed(() => this.current() <= 0);
  protected readonly atEnd = computed(() => this.current() >= this.lastStart());

  protected readonly pages = computed(() => {
    const count = Math.ceil(this.slides().length / this.visible());
    return Array.from({ length: count }, (_, page) => page);
  });
  protected readonly currentPage = computed(() =>
    this.atEnd()
      ? this.pages().length - 1
      : Math.floor(this.current() / this.visible()),
  );
  protected readonly tooManyDots = computed(
    () => this.pages().length > MOST_DOTS,
  );

  protected readonly playing = computed(
    () => this.autoplay() > 0 && !this.stopped(),
  );
  private readonly moving = computed(
    () => this.playing() && !this.hovered() && !this.focused(),
  );

  /** Where a button sent the slides, until they get there. */
  private destination: number | undefined;
  /** Only moves after the first are animated. */
  private placed = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (this.prefersLessMotion()) this.stopped.set(true);
      if (!this.window?.ResizeObserver) return;
      const observer = new this.window.ResizeObserver(() => this.align());
      observer.observe(this.viewport().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    // The slides follow `current`, whoever sets it, and stay in place when their size changes.
    afterRenderEffect(() => {
      this.current();
      this.slides();
      this.itemsPerView();
      this.itemsPerViewWide();
      this.gap();
      untracked(() => this.align());
    });

    afterRenderEffect((onCleanup) => {
      if (!this.moving() || this.slides().length < 2) return;
      const timer = setInterval(() => this.advance(), this.autoplay());
      onCleanup(() => clearInterval(timer));
    });
  }

  next(): void {
    if (this.atEnd() && !this.loop()) return;
    this.advance();
  }

  previous(): void {
    if (!this.atStart()) this.goTo(this.current() - this.visible());
    else if (this.loop()) this.goTo(this.lastStart());
  }

  goTo(slide: number): void {
    this.current.set(Math.min(Math.max(0, slide), this.lastStart()));
  }

  positionOf(slide: SwiperSlide): string {
    return `${this.slides().indexOf(slide) + 1} / ${this.slides().length}`;
  }

  protected goToPage(page: number): void {
    this.goTo(page * this.visible());
  }

  protected onKey(event: KeyboardEvent): void {
    // Keys pressed in a field or a player inside a slide belong to that.
    if (event.target !== event.currentTarget) return;
    const rightToLeft =
      this.window?.getComputedStyle(this.viewport().nativeElement).direction ===
      'rtl';
    const moves: Record<string, () => void> = {
      ArrowRight: () => (rightToLeft ? this.previous() : this.next()),
      ArrowLeft: () => (rightToLeft ? this.next() : this.previous()),
      Home: () => this.goTo(0),
      End: () => this.goTo(this.lastStart()),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    move();
  }

  /** The person took over, so stop waiting for the slides to arrive. */
  protected letGo(): void {
    this.destination = undefined;
  }

  /** After every scroll, whoever caused it. */
  protected follow(): void {
    const nearest = this.nearest();
    if (nearest === undefined) return;
    if (this.destination !== undefined && this.destination !== nearest) return;
    this.destination = undefined;
    this.current.set(nearest);
  }

  private advance(): void {
    this.goTo(this.atEnd() ? 0 : this.current() + this.visible());
  }

  /** Counts how many slides fit, then scrolls to the current one if it isn't there yet. */
  private align(): void {
    const viewport = this.viewport().nativeElement;
    if (!viewport.clientWidth) return;
    this.hiddenSlides.set(
      new Set(
        this.allSlides().filter(({ element }) => element.offsetWidth === 0),
      ),
    );
    if (!this.slides().length) return;

    const offsets = this.offsets();
    if (offsets.length > 1) {
      const step = Math.abs(offsets[1]);
      const gap = step - this.slides()[0].element.offsetWidth;
      const fitting = Math.floor((viewport.clientWidth + gap + 1) / step);
      this.visible.set(Math.max(1, fitting));
    }

    const slide = Math.min(Math.max(0, this.current()), this.lastStart());
    if (this.destination === undefined && this.nearest() === slide) return;
    this.destination = slide;
    viewport.scrollTo?.({
      left: offsets[slide],
      behavior: this.placed ? 'auto' : 'instant',
    });
    this.placed = true;
  }

  /** The slide the scrolling is at. Unknown while there is no layout. */
  private nearest(): number | undefined {
    const { clientWidth, scrollLeft, scrollWidth } =
      this.viewport().nativeElement;
    if (!clientWidth) return undefined;
    const furthest = scrollWidth - clientWidth;
    if (furthest > 1 && Math.abs(scrollLeft) >= furthest - 1) {
      return this.lastStart();
    }
    const distances = this.offsets().map((left) => Math.abs(left - scrollLeft));
    return Math.max(0, distances.indexOf(Math.min(...distances)));
  }

  /** How far each slide is from the first one. Below 0 when reading right to left. */
  private offsets(): number[] {
    const [first] = this.slides();
    return this.slides().map(
      ({ element }) => element.offsetLeft - first.element.offsetLeft,
    );
  }

  private prefersLessMotion(): boolean {
    return !!this.window?.matchMedia?.('(prefers-reduced-motion: reduce)')
      .matches;
  }
}
