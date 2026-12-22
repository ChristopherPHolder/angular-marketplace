import { Directive, computed, input } from '@angular/core';
import { Point } from '../canvas/view';

export type CanvasLinkShape = 'curve' | 'steps' | 'straight';

/**
 * A line from one point of a canvas to another. Goes in `ds-canvas-links`:
 * `<svg:path dsCanvasLink [from]="a" [to]="b" />`.
 */
@Directive({
  selector: 'path[dsCanvasLink]',
  host: { fill: 'none', '[attr.d]': 'way()' },
})
export class CanvasLink {
  readonly from = input.required<Point>();
  readonly to = input.required<Point>();
  readonly shape = input<CanvasLinkShape>('curve');

  protected readonly way = computed(() => {
    const { from, to } = { from: this.from(), to: this.to() };
    const start = `M ${from.x} ${from.y}`;
    const end = `${to.x} ${to.y}`;
    switch (this.shape()) {
      case 'straight':
        return `${start} L ${end}`;
      case 'steps': {
        const middle = (from.x + to.x) / 2;
        return `${start} H ${middle} V ${to.y} H ${to.x}`;
      }
      case 'curve': {
        // Leaves to the right and arrives from the left, also when it goes back.
        const bend = Math.max(Math.abs(to.x - from.x) / 2, bendOf(from, to));
        return `${start} C ${from.x + bend} ${from.y} ${to.x - bend} ${to.y} ${end}`;
      }
    }
  });
}

const bendOf = (from: Point, to: Point) =>
  Math.hypot(to.x - from.x, to.y - from.y) / 4;
