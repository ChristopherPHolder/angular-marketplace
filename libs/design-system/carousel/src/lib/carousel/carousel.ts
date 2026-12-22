import {
  afterRenderEffect,
  Component,
  computed,
  contentChildren,
  DestroyRef,
  ElementRef,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { CarouselSlide } from '../carousel-slide/carousel-slide';

/** How long the track has to stand still before we look where it stopped. */
const SETTLED_AFTER = 100;

/** A row to scroll through, slide by slide. The browser does the scrolling. */
@Component({
  selector: 'ds-carousel',
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
  host: { role: 'region', '[attr.aria-label]': 'label()' },
})
export class Carousel {
  readonly label = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();
  /** The first slide in sight, counted from 0. */
  readonly index = model(0);
  /** How many to show at most. Fewer where slides would get too narrow. */
  readonly perView = input(1);
  /** Names the dot of each stop, counted from 1. Without it there are no dots. */
  readonly dotLabel = input<(stop: number) => string>();

  private readonly slides = contentChildren(CarouselSlide);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly inView = signal(1);
  protected readonly stops = computed(() =>
    Array.from(
      { length: Math.max(1, this.slides().length - this.inView() + 1) },
      (_, stop) => stop,
    ),
  );
  protected readonly last = computed(() => this.stops().length - 1);
  protected readonly current = computed(() =>
    Math.min(Math.max(0, this.index()), this.last()),
  );
  /** Where scrolling brought us by itself. Nothing is left to do then. */
  private stoppedAt?: number = 0;
  private settling?: ReturnType<typeof setTimeout>;

  constructor() {
    afterRenderEffect(() => {
      const slide = this.slides()[this.current()]?.element;
      if (!slide || this.current() === this.stoppedAt) return;
      this.stoppedAt = undefined;
      this.track().nativeElement.scrollTo?.({ left: slide.offsetLeft });
    });
    afterRenderEffect((onCleanup) => {
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.measure());
      observer.observe(this.track().nativeElement);
      onCleanup(() => observer.disconnect());
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.settling));
  }

  protected goTo(stop: number): void {
    this.index.set(Math.min(Math.max(0, stop), this.last()));
  }

  protected move(event: KeyboardEvent): void {
    const track = this.track().nativeElement;
    // Arrow keys belong to whatever has the focus inside a slide.
    if (event.target !== track) return;
    const forward = track.matches(':dir(rtl)') ? 'ArrowLeft' : 'ArrowRight';
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    this.goTo(this.current() + (event.key === forward ? 1 : -1));
  }

  /** Someone swiped, or the scrolling we asked for goes on. */
  protected follow(): void {
    clearTimeout(this.settling);
    this.settling = setTimeout(() => {
      this.stoppedAt = this.nearest();
      this.goTo(this.stoppedAt);
    }, SETTLED_AFTER);
  }

  private measure(): void {
    const width = this.slides()[0]?.element.offsetWidth;
    if (!width) return;
    this.inView.set(
      Math.max(
        1,
        Math.floor((this.track().nativeElement.clientWidth + 1) / width),
      ),
    );
  }

  private nearest(): number {
    const position = this.track().nativeElement.scrollLeft;
    const distances = this.slides()
      .slice(0, this.stops().length)
      .map(({ element }) => Math.abs(element.offsetLeft - position));
    return distances.indexOf(Math.min(...distances));
  }
}
