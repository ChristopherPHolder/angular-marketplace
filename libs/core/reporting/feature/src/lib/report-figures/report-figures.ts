import { Component, inject } from '@angular/core';
import { MetricTile } from '@marketplace/core/reporting/ui';
import { OpenReport } from '../open-report';

/** Each number with how it changed. Pressing one draws it below. */
@Component({
  selector: 'core-report-figures',
  imports: [MetricTile],
  template: `
    @for (figure of report.figures; track figure.name) {
      <button
        type="button"
        [attr.aria-pressed]="figure === report.chosen()"
        (click)="report.ask({ number: $first ? undefined : figure.name })"
      >
        <core-metric-tile
          [label]="figure.label"
          [report]="figure.report()"
          [format]="figure.format"
          [lessIsBetter]="!!figure.lessIsBetter"
          [hasFailed]="figure.hasFailed()"
          [comparedWith]="report.against()"
        />
      </button>
    }
  `,
  styleUrl: './report-figures.scss',
})
export class ReportFigures {
  protected readonly report = inject(OpenReport);
}
