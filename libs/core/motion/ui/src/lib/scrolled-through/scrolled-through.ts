import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

/**
 * How far people are through something taller than their screen, from 0 to 1,
 * for what moves with their scrolling. CSS reads it as `--through`:
 *
 * ```html
 * <div coreScrolledThrough #track="coreScrolledThrough">{{ track.progress() }}</div>
 * ```
 */
@Directive({
  selector: '[coreScrolledThrough]',
  exportAs: 'coreScrolledThrough',
  host: { '[style.--through]': 'progress()' },
})
export class ScrolledThrough {
  private readonly moved = signal(0);
  readonly progress = this.moved.asReadonly();

  constructor() {
    const view = inject(DOCUMENT).defaultView;
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const listening = new AbortController();
    inject(DestroyRef).onDestroy(() => listening.abort());
    afterNextRender(() => {
      const measure = () => {
        const { top, height } = element.getBoundingClientRect();
        const distance = height - (view?.innerHeight ?? 0);
        if (distance <= 0) return;
        this.moved.set(Math.min(1, Math.max(0, -top / distance)));
      };
      measure();
      view?.addEventListener('scroll', measure, {
        passive: true,
        signal: listening.signal,
      });
    });
  }
}
