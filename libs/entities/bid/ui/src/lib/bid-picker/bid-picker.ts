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
import { Bid, bidTitle } from '@marketplace/entities/bid/model';

import type { FormValueControl } from '@angular/forms/signals';

/** Chooses one of several bids by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-bid-picker',
  imports: [Combobox, TextPipe],
  templateUrl: './bid-picker.html',
  styleUrl: './bid-picker.scss',
})
export class BidPicker implements FormValueControl<string> {
  readonly bids = input.required<readonly Bid[]>();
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
    this.bids().map((bid) => ({
      value: bid.id,
      label: bidTitle(bid),
      hint: bid.bidderName,
    })),
  );
}
