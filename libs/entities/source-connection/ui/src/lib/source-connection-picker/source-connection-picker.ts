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
  SourceConnection,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';

import type { FormValueControl } from '@angular/forms/signals';
import { SourceConnectionLabel } from '../source-connection-label/source-connection-label';

/** Chooses one of several connected sources by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-source-connection-picker',
  imports: [Combobox, SourceConnectionLabel, TextPipe],
  templateUrl: './source-connection-picker.html',
  styleUrl: './source-connection-picker.scss',
})
export class SourceConnectionPicker implements FormValueControl<string> {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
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
    this.sourceConnections().map((sourceConnection) => ({
      value: sourceConnection.id,
      label: sourceConnectionTitle(sourceConnection),
      hint: sourceConnection.source,
    })),
  );
  protected readonly chosen = computed(() =>
    this.sourceConnections().find(({ id }) => id === this.value()),
  );
}
