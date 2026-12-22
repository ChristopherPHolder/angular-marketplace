import { Component, computed, input, output } from '@angular/core';
import { GRIPS, Grip } from './resize';
import { Point } from './view';

export interface Pull {
  readonly grip: Grip;
  /** Since it was taken hold of, in pixels. */
  readonly by: Point;
  readonly phase: 'start' | 'move' | 'end' | 'cancel';
}

const STEP = 8;
const LARGE_STEP = 40;
const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const NOWHERE: Point = { x: 0, y: 0 };

/** Eight places to pull at. The last corner is the one that also takes keys. */
@Component({
  selector: 'ds-canvas-grips',
  template: `
    @for (one of grips(); track one.name) {
      @if (one.isLast) {
        <button
          type="button"
          [class]="one.name"
          [style.cursor]="one.cursor"
          [attr.aria-label]="label()"
          (pointerdown)="take($event, one.grip)"
          (pointermove)="pull($event)"
          (pointerup)="letGo('end')"
          (pointercancel)="letGo('cancel')"
          (keydown)="type($event, one.grip)"
        ></button>
      } @else {
        <span
          aria-hidden="true"
          [class]="one.name"
          [style.cursor]="one.cursor"
          (pointerdown)="take($event, one.grip)"
          (pointermove)="pull($event)"
          (pointerup)="letGo('end')"
          (pointercancel)="letGo('cancel')"
        ></span>
      }
    }
  `,
  styleUrl: './canvas-grips.scss',
})
export class CanvasGrips {
  /** Read out for the one that takes keys: "Resize the picture". */
  readonly label = input<string>();
  /** Only corners make sense when the ratio stays. */
  readonly onlyCorners = input(false);
  readonly pulled = output<Pull>();

  protected readonly grips = computed(() =>
    GRIPS.filter(({ x, y }) => !this.onlyCorners() || (x && y)).map((grip) => ({
      grip,
      name: `${['top', 'middle', 'bottom'][grip.y + 1]} ${['left', 'center', 'right'][grip.x + 1]}`,
      cursor: cursorOf(grip),
      isLast: grip.x === 1 && grip.y === 1,
    })),
  );

  private held?: { readonly grip: Grip; readonly from: Point };

  protected take(event: PointerEvent, grip: Grip): void {
    if (event.button !== 0) return;
    // Neither the canvas nor what is below moves.
    event.preventDefault();
    const element = event.currentTarget as HTMLElement;
    element.setPointerCapture?.(event.pointerId);
    this.held = { grip, from: { x: event.clientX, y: event.clientY } };
    this.pulled.emit({ grip, by: NOWHERE, phase: 'start' });
  }

  protected pull({ clientX, clientY }: PointerEvent): void {
    if (!this.held) return;
    const { grip, from } = this.held;
    const by = { x: clientX - from.x, y: clientY - from.y };
    this.pulled.emit({ grip, by, phase: 'move' });
  }

  protected letGo(phase: 'end' | 'cancel'): void {
    if (!this.held) return;
    const { grip } = this.held;
    this.held = undefined;
    this.pulled.emit({ grip, by: NOWHERE, phase });
  }

  protected type(event: KeyboardEvent, grip: Grip): void {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    const step = event.shiftKey ? LARGE_STEP : STEP;
    const by = { x: arrow[0] * step, y: arrow[1] * step };
    this.pulled.emit({ grip, by: NOWHERE, phase: 'start' });
    this.pulled.emit({ grip, by, phase: 'move' });
    this.pulled.emit({ grip, by, phase: 'end' });
  }
}

function cursorOf({ x, y }: Grip): string {
  if (!y) return 'ew-resize';
  if (!x) return 'ns-resize';
  return x === y ? 'nwse-resize' : 'nesw-resize';
}
