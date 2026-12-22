import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { Entrance } from '@marketplace/core/motion/util';
import { Movement } from '../movement/movement';

/**
 * Moves something into view the first time it is scrolled to:
 * `<li [coreReveal]="'one-after-another'" [coreRevealIndex]="$index">`.
 * What is visible from the start stays still.
 */
@Directive({ selector: '[coreReveal]', hostDirectives: [Movement] })
export class Reveal {
  readonly coreReveal = input<Entrance>('fade');
  readonly coreRevealIndex = input(0);

  constructor() {
    const movement = inject(Movement);
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      let isWaiting = false;
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          isWaiting = true;
          return;
        }
        observer.disconnect();
        if (!isWaiting) return;
        movement.enter(this.coreReveal(), {
          index: this.coreRevealIndex(),
        });
      });
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
