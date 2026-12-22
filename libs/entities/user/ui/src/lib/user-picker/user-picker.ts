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
import { User, userTitle } from '@marketplace/entities/user/model';

import type { FormValueControl } from '@angular/forms/signals';
import { UserLabel } from '../user-label/user-label';

/** Chooses one of several people by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-user-picker',
  imports: [Combobox, TextPipe, UserLabel],
  templateUrl: './user-picker.html',
  styleUrl: './user-picker.scss',
})
export class UserPicker implements FormValueControl<string> {
  readonly users = input.required<readonly User[]>();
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
    this.users().map((user) => ({
      value: user.id,
      label: userTitle(user),
      hint: user.city,
    })),
  );
  protected readonly chosen = computed(() =>
    this.users().find(({ id }) => id === this.value()),
  );
}
