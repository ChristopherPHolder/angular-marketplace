import {
  Directive,
  ElementRef,
  Injector,
  OnChanges,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { Movement } from '../movement/movement';

interface Place {
  readonly x: number;
  readonly y: number;
}

/**
 * Lets the parts of a list go to their new places when a filter or another order
 * changes it, instead of jumping there. New ones fade in:
 *
 * ```html
 * <ul [coreMovingList]="listings()">
 *   @for (listing of listings(); track listing.id) { <li>…</li> }
 * </ul>
 * ```
 *
 * It needs `track` with something that stays the same, or every part is new.
 */
@Directive({ selector: '[coreMovingList]', hostDirectives: [Movement] })
export class MovingList implements OnChanges {
  /** What the list shows. The parts move when it changes. */
  readonly coreMovingList = input.required<unknown>();

  private readonly movement = inject(Movement, { self: true });
  private readonly injector = inject(Injector);
  private readonly list =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Angular calls it between the new value and the new parts: they still are where they were. */
  ngOnChanges(): void {
    const duration = this.list.children.length ? this.movement.duration() : 0;
    if (!duration) return;
    const before = this.places();
    afterNextRender(
      { read: () => this.play(before, duration) },
      { injector: this.injector },
    );
  }

  private play(before: ReadonlyMap<Element, Place>, duration: number): void {
    const after = this.places();
    const timing = { duration: duration * 1.5, easing: EASING };
    // What comes from further away than the screen is high would only race past.
    const furthest = this.list.ownerDocument.defaultView?.innerHeight ?? 0;
    for (const [part, to] of after) {
      const from = before.get(part);
      if (!from || Math.abs(from.y - to.y) > furthest) {
        part.animate?.([{ opacity: 0, scale: 0.96 }, {}], timing);
      } else if (from.x !== to.x || from.y !== to.y) {
        const translate = `${from.x - to.x}px ${from.y - to.y}px`;
        part.animate?.([{ translate }, { translate: '0 0' }], timing);
      }
    }
  }

  /** Within the list, so nobody notices when the page scrolled in between. */
  private places(): Map<Element, Place> {
    const { left, top } = this.list.getBoundingClientRect();
    return new Map(
      Array.from(this.list.children, (part) => {
        const box = part.getBoundingClientRect();
        return [
          part,
          { x: Math.round(box.left - left), y: Math.round(box.top - top) },
        ];
      }),
    );
  }
}

const EASING = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
