import { Component, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { MetricReport } from '@marketplace/core/reporting/util';

export interface CompareWithSimilarSellersPageFigure {
  readonly name: string;
  readonly label: string;
  readonly format: Intl.NumberFormatOptions;
  readonly report: MetricReport | undefined;
}

/** Each number with how it changed. Pressing one draws it below. */
@Component({
  selector: 'insights-compare-with-similar-sellers-page-figures',
  imports: [MetricTile, TextPipe],
  template: `@for (figure of figures(); track figure.name) {
    <button
      type="button"
      [attr.aria-pressed]="figure.name === chosen()"
      (click)="chosen.set(figure.name)"
    >
      <core-metric-tile
        [label]="figure.label | text"
        [report]="figure.report"
        [format]="figure.format"
        [lessIsBetter]="isBadWhenHigh(figure.name)"
      />
    </button>
  }`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 6);
    }
    button {
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
    button[aria-pressed='true'] {
      border-color: var(--color-primary);
      box-shadow: inset 0 -3px var(--color-primary);
    }
    button:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
  `,
})
export class CompareWithSimilarSellersPageFigures {
  readonly figures =
    input.required<readonly CompareWithSimilarSellersPageFigure[]>();
  readonly chosen = model.required<string>();

  /** Fewer of these is good news. */
  protected isBadWhenHigh(name: string): boolean {
    return ['answer-time'].includes(name);
  }
}
