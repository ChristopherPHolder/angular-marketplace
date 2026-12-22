import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DateRangePicker } from '@marketplace/core/reporting/ui';
import { Select } from '@marketplace/design-system/select';
import { OpenReport } from '../open-report';

/** Which days a report is about, and what they are compared with. */
@Component({
  selector: 'core-report-controls',
  imports: [DateRangePicker, Select, TextPipe],
  template: `
    <core-date-range-picker
      [range]="report.range()"
      [today]="report.today"
      (rangeChange)="report.ask($event)"
    />
    <label>
      {{ 'Compared with' | text }}
      <select
        dsSelect
        [value]="report.against()"
        [options]="choices()"
        (valueChange)="compareWith($event)"
      ></select>
    </label>
  `,
  styleUrl: './report-controls.scss',
})
export class ReportControls {
  private readonly texts = inject(Texts);
  protected readonly report = inject(OpenReport);

  protected readonly choices = computed(() => [
    { value: 'before', label: this.texts.text('The days before') },
    { value: 'last-year', label: this.texts.text('The same days last year') },
  ]);

  /** What is usual isn't in the address. */
  protected compareWith(against: string): void {
    this.report.ask({ against: against === 'before' ? undefined : against });
  }
}
