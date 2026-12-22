import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { toCsv } from '@marketplace/core/reporting/util';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { OpenReport } from '../open-report';

/** What a number is made of. With more than one way to split it, people choose. */
@Component({
  selector: 'core-report-breakdown',
  imports: [
    BreakdownTable,
    Button,
    Card,
    ErrorMessage,
    Icon,
    SegmentedControl,
    SegmentedOption,
    Skeleton,
    SkeletonGroup,
    TextPipe,
  ],
  templateUrl: './report-breakdown.html',
  styleUrl: './report-breakdown.scss',
})
export class ReportBreakdown {
  private readonly texts = inject(Texts);
  private readonly files = inject(FileSaver);
  protected readonly report = inject(OpenReport);

  /** Steps follow each other: they are no parts of a whole. */
  protected readonly isSteps = computed(
    () => this.report.split()?.name === 'step',
  );
  protected readonly heading = computed(() => {
    const number = this.texts.text(this.report.splitFigure().label);
    const heading = this.texts.text(this.report.split()?.heading ?? '');
    return this.isSteps() ? heading : `${number}: ${heading}`;
  });

  protected save(): void {
    const { parts } = this.report;
    if (!parts.hasValue()) return;
    const columns = [
      this.report.split()?.label ?? '',
      this.isSteps() ? 'How many' : this.report.splitFigure().label,
      'Compared with',
    ].map((column) => this.texts.text(column));
    const rows = parts
      .value()
      .map(({ label, value, before }) => [
        this.texts.text(label),
        value,
        before,
      ]);
    this.files.saveCsv(this.heading(), toCsv(columns, rows));
  }
}
