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
import { Claim, claimTitle } from '@marketplace/entities/claim/model';

import type { FormValueControl } from '@angular/forms/signals';
import { ClaimLabel } from '../claim-label/claim-label';

/** Chooses one of several claims by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-claim-picker',
  imports: [ClaimLabel, Combobox, TextPipe],
  templateUrl: './claim-picker.html',
  styleUrl: './claim-picker.scss',
})
export class ClaimPicker implements FormValueControl<string> {
  readonly claims = input.required<readonly Claim[]>();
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
    this.claims().map((claim) => ({
      value: claim.id,
      label: claimTitle(claim),
      hint: claim.orderName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.claims().find(({ id }) => id === this.value()),
  );
}
