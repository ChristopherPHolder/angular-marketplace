import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Canvas } from '@marketplace/design-system/canvas';
import { PlanThing, boundsOfThing } from '@marketplace/venues/halls/util';

/** It stops at every fifth degree, and with Shift at every single one. */
const STEP = 5;

/** A knob above something that turns it around its middle. */
@Component({
  // SVG has no elements of our own, so it sits on a group.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[venuesTurnHandle]',
  imports: [TextPipe],
  template: `
    <svg:path [attr.d]="line()" />
    <svg:circle
      role="slider"
      tabindex="0"
      aria-valuemin="-180"
      aria-valuemax="180"
      [attr.aria-valuenow]="angle()"
      [attr.aria-valuetext]="angle() + '°'"
      [attr.aria-label]="'Turn it' | text"
      [attr.cx]="knob().x"
      [attr.cy]="knob().y"
      (pointerdown)="grab($event)"
      (pointermove)="pull($event)"
      (pointerup)="letGo()"
      (pointercancel)="drawn.set(undefined)"
      (keydown)="type($event)"
    />
  `,
  styles: `
    path {
      stroke: var(--color-primary);
      stroke-width: calc(1px / var(--canvas-zoom, 20));
    }

    circle {
      r: calc(8px / var(--canvas-zoom, 20));
      fill: var(--color-background);
      stroke: var(--color-primary);
      stroke-width: calc(2px / var(--canvas-zoom, 20));
      cursor: grab;
      touch-action: none;
      outline: none;

      &:focus-visible {
        stroke: var(--color-focus);
        stroke-width: calc(4px / var(--canvas-zoom, 20));
      }
    }
  `,
})
export class TurnHandle {
  readonly thing = input.required<PlanThing>({ alias: 'venuesTurnHandle' });
  readonly turned = output<number>();

  private readonly canvas = inject(Canvas);
  /** While somebody turns it, before it is let go. */
  protected readonly drawn = signal<number | undefined>(undefined);
  private isHeld = false;

  protected readonly angle = computed(() =>
    withinHalf(this.drawn() ?? this.thing().angle ?? 0),
  );
  /** Above the top edge of what it turns, as far as a finger is wide. */
  private readonly reach = computed(() => {
    const { at, angle: _, ...straight } = this.thing();
    const box = boundsOfThing({ ...straight, at } as PlanThing);
    return at.y - box.y + 28 / this.canvas.view().zoom;
  });
  protected readonly knob = computed(() => {
    const { at } = this.thing();
    const turn = (this.angle() * Math.PI) / 180;
    return {
      x: at.x + this.reach() * Math.sin(turn),
      y: at.y - this.reach() * Math.cos(turn),
    };
  });
  protected readonly line = computed(() => {
    const { at } = this.thing();
    return `M${at.x} ${at.y}L${this.knob().x} ${this.knob().y}`;
  });

  protected grab(event: PointerEvent): void {
    event.preventDefault();
    const knob = event.currentTarget as SVGElement;
    knob.setPointerCapture?.(event.pointerId);
    knob.focus();
    this.isHeld = true;
  }

  protected pull(event: PointerEvent): void {
    if (!this.isHeld) return;
    const { at } = this.thing();
    const { x, y } = this.canvas.pointAt(event);
    const degrees = (Math.atan2(x - at.x, at.y - y) * 180) / Math.PI;
    const step = event.shiftKey ? 1 : STEP;
    this.drawn.set(Math.round(degrees / step) * step);
  }

  protected letGo(): void {
    this.isHeld = false;
    const angle = this.drawn();
    this.drawn.set(undefined);
    if (angle !== undefined) this.turned.emit(withinHalf(angle));
  }

  protected type(event: KeyboardEvent): void {
    const way = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[
      event.key
    ];
    if (!way) return;
    event.preventDefault();
    // Otherwise the canvas would hear it too.
    event.stopPropagation();
    this.turned.emit(
      withinHalf(this.angle() + way * (event.shiftKey ? 1 : STEP)),
    );
  }
}

/** 190 degrees to the right is 170 to the left. */
const withinHalf = (degrees: number) =>
  ((((degrees + 180) % 360) + 360) % 360) - 180;
