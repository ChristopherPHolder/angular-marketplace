import { Component, computed, input } from '@angular/core';
import { Axis } from '@marketplace/core/charts/util';

/** The values along one side of a chart, with quiet lines to follow. */
@Component({
  // Only SVG elements can be inside an SVG.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[coreChartAxis]',
  template: `
    @for (tick of ticks(); track $index) {
      @if (tick.line; as line) {
        <svg:line
          [attr.x1]="line.start"
          [attr.x2]="line.end"
          [attr.y1]="tick.y"
          [attr.y2]="tick.y"
        />
      }
      <svg:text
        [attr.x]="tick.x"
        [attr.y]="tick.y"
        [attr.text-anchor]="tick.anchor"
      >
        {{ tick.text }}
      </svg:text>
    }
  `,
  styles: `
    line {
      stroke: var(--color-border);
    }

    text {
      dominant-baseline: central;
      fill: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class ChartAxis {
  readonly axis = input.required<Axis>({ alias: 'coreChartAxis' });

  protected readonly ticks = computed(() => {
    const { side, position, reach, ticks } = this.axis();
    return ticks.map(({ at, text }) =>
      side === 'left'
        ? {
            text,
            x: position,
            y: at,
            anchor: 'end',
            line: reach && { start: position + 8, end: reach },
          }
        : { text, x: at, y: position + 14, anchor: 'middle', line: undefined },
    );
  });
}
