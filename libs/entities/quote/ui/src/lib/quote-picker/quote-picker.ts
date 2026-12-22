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
import { Quote, quoteTitle } from '@marketplace/entities/quote/model';

import type { FormValueControl } from '@angular/forms/signals';

/** Chooses one of several quotes by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-quote-picker',
  imports: [Combobox, TextPipe],
  templateUrl: './quote-picker.html',
  styleUrl: './quote-picker.scss',
})
export class QuotePicker implements FormValueControl<string> {
  readonly quotes = input.required<readonly Quote[]>();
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
    this.quotes().map((quote) => ({
      value: quote.id,
      label: quoteTitle(quote),
      hint: quote.provider,
    })),
  );
}
