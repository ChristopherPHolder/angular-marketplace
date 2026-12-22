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
import { Guide, guideTitle } from '@marketplace/entities/guide/model';

import type { FormValueControl } from '@angular/forms/signals';
import { GuideLabel } from '../guide-label/guide-label';

/** Chooses one of several guides by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-guide-picker',
  imports: [Combobox, GuideLabel, TextPipe],
  templateUrl: './guide-picker.html',
  styleUrl: './guide-picker.scss',
})
export class GuidePicker implements FormValueControl<string> {
  readonly guides = input.required<readonly Guide[]>();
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
    this.guides().map((guide) => ({
      value: guide.id,
      label: guideTitle(guide),
      hint: guide.topic,
    })),
  );
  protected readonly chosen = computed(() =>
    this.guides().find(({ id }) => id === this.value()),
  );
}
