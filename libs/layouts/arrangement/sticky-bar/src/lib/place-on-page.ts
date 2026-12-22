import {
  DOCUMENT,
  Directive,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { OptionsOf } from '@marketplace/core/layout/util';
import { STICKY_BAR_OPTIONS } from './sticky-bar-options';

type Edge = OptionsOf<typeof STICKY_BAR_OPTIONS>['edge'];

/**
 * Goes around the bar and keeps its place on the page free. While that place is out of
 * view, the bar sticks to the edge. So it covers nothing once you reach the end.
 */
@Directive({
  selector: '[layoutPlaceOnPage]',
  exportAs: 'layoutPlaceOnPage',
  host: { '[style.min-block-size.px]': 'isStuck() ? height() : null' },
})
export class PlaceOnPage {
  readonly edge = input.required<Edge>({
    alias: 'layoutPlaceOnPage',
  });

  /** Unknown on the server: then it is further down, as on most pages. */
  private readonly place = signal<'above' | 'here' | 'below'>('below');
  protected readonly height = signal(64);
  readonly isStuck = computed(
    () => this.place() === (this.edge() === 'bottom' ? 'below' : 'above'),
  );

  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const window = inject(DOCUMENT).defaultView;
    afterRenderEffect((onCleanup) => {
      if (!window?.IntersectionObserver) return;
      const observer = new window.IntersectionObserver(
        ([{ intersectionRatio, boundingClientRect }]) => {
          const height = element.firstElementChild?.clientHeight;
          if (height) this.height.set(height);
          if (intersectionRatio > 0.98) this.place.set('here');
          else this.place.set(boundingClientRect.top < 0 ? 'above' : 'below');
        },
        { threshold: [0, 0.99] },
      );
      observer.observe(element);
      onCleanup(() => observer.disconnect());
    });
  }
}
