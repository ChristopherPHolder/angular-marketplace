import { Component, inject, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { Change } from '@marketplace/core/reporting/ui';
import { ReportPoint, toCsv } from '@marketplace/core/reporting/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/** The numbers behind a chart: to read on the page, or as a file. */
@Component({
  selector: 'core-report-numbers',
  imports: [Button, Change, Icon, NumberPipe, TextPipe],
  templateUrl: './report-numbers.html',
  styleUrl: './report-numbers.scss',
})
export class ReportNumbers {
  private readonly texts = inject(Texts);
  private readonly files = inject(FileSaver);

  readonly label = input.required<string>();
  /** What each point is called, such as a day. */
  readonly names = input.required<readonly string[]>();
  readonly points = input.required<readonly ReportPoint[]>();
  readonly format = input.required<Intl.NumberFormatOptions>();
  readonly lessIsBetter = input.required<boolean>();

  protected readonly isOpen = signal(false);

  protected save(): void {
    const label = this.texts.text(this.label());
    const columns = ['From', 'To', this.label(), 'Compared with'];
    const rows = this.points().map(({ from, to, value, before }) => [
      from,
      to,
      value,
      before,
    ]);
    const heads = columns.map((column) => this.texts.text(column));
    this.files.saveCsv(label, toCsv(heads, rows));
  }
}
