import { Component, input } from '@angular/core';
import { Annotation } from '@marketplace/core/charts/util';

/** A target or limit across the chart, with its name and number at the end. */
@Component({
  // Only SVG elements can be inside an SVG.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[coreChartAnnotation]',
  template: `
    @let line = annotation();
    <svg:line
      [attr.x1]="line.from.x"
      [attr.y1]="line.from.y"
      [attr.x2]="line.to.x"
      [attr.y2]="line.to.y"
    />
    <svg:text [attr.x]="line.to.x" [attr.y]="line.to.y - 6" text-anchor="end">
      {{ line.text }}
    </svg:text>
  `,
  styles: `
    line {
      stroke: var(--color-text-muted);
      stroke-width: 1.5;
      stroke-dasharray: 6 4;
    }

    /* A line of the chart can run behind it. */
    text {
      fill: var(--color-text);
      stroke: var(--color-surface);
      stroke-width: 3;
      paint-order: stroke;
    }
  `,
})
export class ChartAnnotation {
  readonly annotation = input.required<Annotation>({
    alias: 'coreChartAnnotation',
  });
}
