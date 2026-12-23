import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CanvasItem } from '@marketplace/design-system/canvas';
import {
  HallLandmark,
  HallPoint,
  StandingPart,
  cornersOf,
} from '@marketplace/toolkit/hall-plan';
import { PLAN_STEP, addCorner } from '@marketplace/venues/halls/util';

/** The corners of an area. They can be dragged, and the plus between two adds one. */
@Component({
  // SVG has no elements of our own, so it sits on a group.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[venuesOutlineHandles]',
  imports: [CanvasItem, TextPipe],
  template: `
    @for (edge of edges(); track $index) {
      <svg:circle
        class="add"
        role="button"
        tabindex="0"
        [attr.aria-label]="'Add a corner' | text"
        [attr.cx]="edge.x"
        [attr.cy]="edge.y"
        (pointerdown)="$event.preventDefault()"
        (click)="add($index)"
        (keydown.enter)="add($index)"
      />
    }
    @for (corner of corners(); track $index) {
      <svg:g
        [dsCanvasItem]="'Corner {number}' | text: { number: $index + 1 }"
        [step]="step"
        [x]="corner.x"
        [y]="corner.y"
        (moved)="move($index, $event)"
        (keydown.delete)="remove($event, $index)"
        (keydown.backspace)="remove($event, $index)"
      >
        <svg:circle class="corner" />
      </svg:g>
    }
  `,
  styles: `
    circle {
      stroke: var(--color-primary);
      stroke-width: calc(2px / var(--canvas-zoom, 20));
    }

    .corner {
      r: calc(7px / var(--canvas-zoom, 20));
      fill: var(--color-background);
    }

    .add {
      r: calc(4px / var(--canvas-zoom, 20));
      fill: var(--color-primary);
      cursor: copy;
      opacity: 0.6;
      outline: none;

      &:hover,
      &:focus-visible {
        r: calc(7px / var(--canvas-zoom, 20));
        opacity: 1;
      }
    }
  `,
})
export class OutlineHandles {
  readonly thing = input.required<StandingPart | HallLandmark>({
    alias: 'venuesOutlineHandles',
  });
  readonly bent = output<readonly HallPoint[]>();

  protected readonly step = PLAN_STEP;
  protected readonly corners = computed(() => cornersOf(this.thing()));
  protected readonly edges = computed(() =>
    this.corners().map((corner, index, all) => {
      const next = all[(index + 1) % all.length];
      return { x: (corner.x + next.x) / 2, y: (corner.y + next.y) / 2 };
    }),
  );

  protected add(after: number): void {
    this.bent.emit(addCorner(this.thing().outline, after));
  }

  protected move(index: number, to: HallPoint): void {
    const { at, angle = 0, outline } = this.thing();
    // The outline doesn't know that the whole thing was turned.
    const turn = (-angle * Math.PI) / 180;
    const [x, y] = [to.x - at.x, to.y - at.y];
    const corner = {
      x: round(x * Math.cos(turn) - y * Math.sin(turn)),
      y: round(x * Math.sin(turn) + y * Math.cos(turn)),
    };
    this.bent.emit(
      outline.map((one, position) => (position === index ? corner : one)),
    );
  }

  /** Three corners are the fewest a shape can have. */
  protected remove(event: Event, index: number): void {
    // Otherwise the editor would remove the whole thing.
    event.stopPropagation();
    const { outline } = this.thing();
    if (outline.length > 3) {
      this.bent.emit(outline.filter((_, position) => position !== index));
    }
  }
}

const round = (value: number) => Number(value.toFixed(2));
