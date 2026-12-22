import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  AppearingChoice,
  appearingOnScreen,
  delayOf,
  startOf,
} from './appearing';

const DURATION = 400;

/**
 * Lets something move into place the first time it is scrolled to. With
 * `one-after-another` its children do, so put it on the list and not on each
 * card.
 *
 * It never hides anything beforehand. What the server sent stays visible, also
 * when scripts fail, and what is on screen from the start doesn't move at all:
 * people are reading it already.
 */
@Directive({ selector: '[interactionAppearing]' })
export class AppearingDirective {
  private readonly interactions = inject(Interactions);
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Overrules what the market chose, for this element only. */
  readonly given = input<AppearingChoice | ''>('', {
    alias: 'interactionAppearing',
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const Observer = this.view?.IntersectionObserver;
      if (!Observer || this.wantsLessMotion()) return;
      let isFirstReport = true;
      const observer = new Observer((entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          observer.disconnect();
          if (!isFirstReport) this.play();
        }
        isFirstReport = false;
      });
      observer.observe(this.element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private play(): void {
    const choice = this.given() || this.interactions.choice(appearingOnScreen);
    const start = startOf(choice);
    if (!start) return;
    const moving =
      choice === 'one-after-another'
        ? Array.from(this.element.children)
        : [this.element];
    moving.forEach((element, place) =>
      element.animate?.([start, {}], {
        duration: DURATION,
        delay: delayOf(choice, place),
        easing: 'ease-out',
        // Keeps the later ones hidden until it is their turn.
        fill: 'backwards',
      }),
    );
  }

  private wantsLessMotion(): boolean {
    const query = this.view?.matchMedia?.('(prefers-reduced-motion: reduce)');
    return query?.matches ?? false;
  }
}
