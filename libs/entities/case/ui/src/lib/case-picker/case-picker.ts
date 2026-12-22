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
import { Case, caseTitle } from '@marketplace/entities/case/model';

import type { FormValueControl } from '@angular/forms/signals';
import { CaseLabel } from '../case-label/case-label';

/** Chooses one of several cases by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-case-picker',
  imports: [CaseLabel, Combobox, TextPipe],
  templateUrl: './case-picker.html',
  styleUrl: './case-picker.scss',
})
export class CasePicker implements FormValueControl<string> {
  readonly cases = input.required<readonly Case[]>();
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
    this.cases().map((supportCase) => ({
      value: supportCase.id,
      label: caseTitle(supportCase),
      hint: supportCase.openedByName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.cases().find(({ id }) => id === this.value()),
  );
}
