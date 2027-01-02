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
import { Movement } from '@marketplace/core/motion/ui';
import { planEntrance } from '@marketplace/core/motion/util';
import { AppearingChoice, appearingOnScreen } from '../appearing-on-screen';

/** Until a page has taken the place of the one before. In milliseconds. */
const ARRIVES_IN = 500;

/**
 * Lets something move into place the first time it is scrolled to, the way the
 * market chose. With `one-after-another` its children do, so put it on the list
 * and not on each card:
 *
 * ```html
 * <ul interactionAppearing>
 *   <li>…</li>
 * </ul>
 * ```
 *
 * What is on screen from the start doesn't move: people are reading it already.
 * Use `coreReveal` for a movement that doesn't depend on the market.
 */
@Directive({
  selector: '[interactionAppearing]',
  hostDirectives: [Movement],
})
export class Appearing {
  private readonly interactions = inject(Interactions);
  private readonly movement = inject(Movement, { self: true });
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Overrules what the market chose, for this element only. */
  readonly interactionAppearing = input<AppearingChoice | ''>('');

  constructor() {
    const view = inject(DOCUMENT).defaultView;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!view?.IntersectionObserver) return;
      let isWaiting = false;
      const observer = new view.IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          // Only below the screen. Above it, somebody scrolled on before the app ran.
          isWaiting = entries.every(
            ({ boundingClientRect: { top } }) => top >= view.innerHeight,
          );
          if (!isWaiting) observer.disconnect();
          return;
        }
        observer.disconnect();
        if (isWaiting) this.play();
      });
      // Sooner, the page before or its scroll position would still decide what is
      // below the screen, and this would move right after the whole page did.
      const arriving = view.setTimeout(
        () => observer.observe(this.element),
        ARRIVES_IN,
      );
      destroyRef.onDestroy(() => {
        view.clearTimeout(arriving);
        observer.disconnect();
      });
    });
  }

  private play(): void {
    const choice =
      this.interactionAppearing() ||
      this.interactions.choice(appearingOnScreen);
    if (choice !== 'one-after-another') return this.movement.enter(choice);
    const duration = this.movement.duration();
    Array.from(severalIn(this.element).children).forEach((child, index) => {
      const plan = planEntrance(choice, duration, { index });
      if (plan) child.animate?.(plan.keyframes, plan.timing);
    });
  }
}

/** The first element inside with more than one, past those that only wrap it. */
function severalIn(element: Element): Element {
  const [only, another] = element.children;
  return only && !another ? severalIn(only) : element;
}
