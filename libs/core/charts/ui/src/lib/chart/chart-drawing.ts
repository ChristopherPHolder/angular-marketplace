import { Component, computed, input, linkedSignal } from '@angular/core';
import { Canvas, Drawing } from '@marketplace/core/charts/util';
import { ChartAnnotation } from '../annotation/annotation';
import { ChartAxis } from '../axis/axis';
import { ChartLegend } from '../legend/legend';
import { ChartTooltip } from '../tooltip/tooltip';

/**
 * Puts a drawing on the page, with everything around it: axes, a legend, a
 * tooltip for the mouse, touch and arrow keys, and a table for screen readers.
 */
@Component({
  selector: 'core-chart-drawing',
  imports: [ChartAnnotation, ChartAxis, ChartLegend, ChartTooltip],
  templateUrl: './chart-drawing.html',
  styleUrl: './chart-drawing.scss',
})
export class ChartDrawing {
  readonly label = input.required<string>();
  readonly canvas = input.required<Pick<Canvas, 'width' | 'height'>>();
  readonly drawing = input.required<Drawing>();

  /** Which spot is pointed at. New data starts without one. */
  private readonly active = linkedSignal<Drawing, number | undefined>({
    source: this.drawing,
    computation: () => undefined,
  });
  protected readonly spot = computed(() => {
    const active = this.active();
    return active === undefined ? undefined : this.drawing().spots[active];
  });
  protected readonly viewBox = computed(() => {
    const { width, height } = this.canvas();
    return `0 0 ${width} ${height}`;
  });

  protected pointAt(index: number | undefined): void {
    this.active.set(index);
  }

  /** A finger that lifts wants to read; a mouse that leaves is done. */
  protected leave({ pointerType }: PointerEvent): void {
    if (pointerType !== 'touch') this.pointAt(undefined);
  }

  protected move(event: KeyboardEvent): void {
    const last = this.drawing().spots.length - 1;
    const active = this.active();
    const next = {
      ArrowRight: Math.min(last, (active ?? -1) + 1),
      ArrowLeft: Math.max(0, (active ?? last + 1) - 1),
      Home: 0,
      End: last,
    }[event.key];
    if (event.key === 'Escape') this.pointAt(undefined);
    if (next === undefined || last < 0) return;
    // Otherwise the page scrolls too.
    event.preventDefault();
    this.pointAt(next);
  }
}
