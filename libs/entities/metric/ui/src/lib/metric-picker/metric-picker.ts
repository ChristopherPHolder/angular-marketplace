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
import { Metric, metricTitle } from '@marketplace/entities/metric/model';

import type { FormValueControl } from '@angular/forms/signals';
import { MetricLabel } from '../metric-label/metric-label';

/** Chooses one of several numbers by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-metric-picker',
  imports: [Combobox, MetricLabel, TextPipe],
  templateUrl: './metric-picker.html',
  styleUrl: './metric-picker.scss',
})
export class MetricPicker implements FormValueControl<string> {
  readonly metrics = input.required<readonly Metric[]>();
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
    this.metrics().map((metric) => ({
      value: metric.id,
      label: metricTitle(metric),
      hint: metric.explanation,
    })),
  );
  protected readonly chosen = computed(() =>
    this.metrics().find(({ id }) => id === this.value()),
  );
}
