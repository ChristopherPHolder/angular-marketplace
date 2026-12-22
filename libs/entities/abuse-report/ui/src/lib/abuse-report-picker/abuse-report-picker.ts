import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import {
  AbuseReport,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

import type { FormValueControl } from '@angular/forms/signals';
import { AbuseReportLabel } from '../abuse-report-label/abuse-report-label';

/** Chooses one of several reports by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-abuse-report-picker',
  imports: [AbuseReportLabel, Combobox, TextPipe],
  templateUrl: './abuse-report-picker.html',
  styleUrl: './abuse-report-picker.scss',
})
export class AbuseReportPicker implements FormValueControl<string> {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.abuseReports().map((abuseReport) => ({
      value: abuseReport.id,
      label: abuseReportTitle(abuseReport),
      hint: abuseReport.reportedByName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.abuseReports().find(({ id }) => id === this.value()),
  );
}
