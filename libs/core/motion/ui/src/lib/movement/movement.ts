import { Directive, ElementRef, inject } from '@angular/core';
import {
  Entrance,
  EntranceOptions,
  planEntrance,
} from '@marketplace/core/motion/util';

const STANDARD = 200;

/**
 * Lets another directive move its element the way the theme and the person want.
 * Without a selector, because only other directives use it:
 *
 * ```ts
 * @Directive({ selector: '[shake]', hostDirectives: [Movement] })
 * export class Shake {
 *   private readonly movement = inject(Movement);
 * ```
 */
@Directive()
export class Movement {
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /**
   * Milliseconds: the theme's `--motion`, or 0 for people who asked for less
   * movement. Ask when something is about to move, which is never on the server.
   */
  duration(): number {
    const view = this.element.ownerDocument.defaultView;
    if (!view || prefersLessMotion(view)) return 0;
    const styles = view.getComputedStyle(this.element);
    return parseDuration(styles.getPropertyValue('--motion')) ?? STANDARD;
  }

  /** Moves the element into view once. */
  enter(entrance: Entrance, options?: EntranceOptions): void {
    const plan = planEntrance(entrance, this.duration(), options);
    if (plan) this.element.animate?.(plan.keyframes, plan.timing);
  }
}

/** Milliseconds in a CSS time such as `0.2s` or `200ms`. */
function parseDuration(css: string): number | undefined {
  const [, value, unit] = /^\s*([\d.]+)(ms|s)\s*$/.exec(css) ?? [];
  if (!value) return undefined;
  return unit === 's' ? Number(value) * 1000 : Number(value);
}

function prefersLessMotion(view: Window): boolean {
  return (
    typeof view.matchMedia === 'function' &&
    view.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
