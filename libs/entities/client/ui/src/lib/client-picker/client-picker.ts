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
import { Client, clientTitle } from '@marketplace/entities/client/model';

import type { FormValueControl } from '@angular/forms/signals';
import { ClientLabel } from '../client-label/client-label';

/** Chooses one of several clients by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-client-picker',
  imports: [ClientLabel, Combobox, TextPipe],
  templateUrl: './client-picker.html',
  styleUrl: './client-picker.scss',
})
export class ClientPicker implements FormValueControl<string> {
  readonly clients = input.required<readonly Client[]>();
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
    this.clients().map((client) => ({
      value: client.id,
      label: clientTitle(client),
      hint: client.contactName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.clients().find(({ id }) => id === this.value()),
  );
}
