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
import { Market, marketTitle } from '@marketplace/entities/market/model';

import type { FormValueControl } from '@angular/forms/signals';
import { MarketLabel } from '../market-label/market-label';

/** Chooses one of several markets by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-market-picker',
  imports: [Combobox, MarketLabel, TextPipe],
  templateUrl: './market-picker.html',
  styleUrl: './market-picker.scss',
})
export class MarketPicker implements FormValueControl<string> {
  readonly markets = input.required<readonly Market[]>();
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
    this.markets().map((market) => ({
      value: market.id,
      label: marketTitle(market),
      hint: market.address,
    })),
  );
  protected readonly chosen = computed(() =>
    this.markets().find(({ id }) => id === this.value()),
  );
}
