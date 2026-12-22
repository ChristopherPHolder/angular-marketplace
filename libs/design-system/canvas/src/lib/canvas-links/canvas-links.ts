import { Component, booleanAttribute, inject, input } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** The lines between the things on a canvas, behind them and with an arrow. */
@Component({
  selector: 'ds-canvas-links',
  template: `<svg aria-hidden="true">
    @if (arrows()) {
      <defs>
        <marker
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
          [id]="arrowId"
        >
          <path d="M0 0 10 5 0 10z" />
        </marker>
      </defs>
    }
    <g [style.marker-end]="arrows() ? 'url(#' + arrowId + ')' : null">
      <ng-content />
    </g>
  </svg>`,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    svg {
      position: absolute;
      inline-size: 100%;
      block-size: 100%;
      overflow: visible;
      stroke: var(--color-text-muted);
      /* As thick from near and from far. */
      stroke-width: calc(2px / var(--canvas-zoom, 1));
    }
    marker path {
      fill: var(--color-text-muted);
      stroke: none;
    }
  `,
})
export class CanvasLinks {
  readonly arrows = input(true, { transform: booleanAttribute });
  protected readonly arrowId = inject(UniqueIds).next('ds-canvas-arrow');
}
