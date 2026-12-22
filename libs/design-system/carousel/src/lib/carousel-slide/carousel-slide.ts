import { Component, ElementRef, inject, input } from '@angular/core';

/** One stop of a carousel. */
@Component({
  selector: 'ds-carousel-slide',
  template: `<ng-content />`,
  styles: `
    :host {
      display: block;
      flex: 0 0 var(--ds-carousel-slide-width, 100%);
      min-width: 0;
      scroll-snap-align: start;
    }
  `,
  host: { role: 'group', '[attr.aria-label]': 'label() || null' },
})
export class CarouselSlide {
  /** Such as "2 of 5", or what the slide shows. */
  readonly label = input('');
  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
