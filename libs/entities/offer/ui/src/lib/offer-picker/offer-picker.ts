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
import { Offer, offerTitle } from '@marketplace/entities/offer/model';

import type { FormValueControl } from '@angular/forms/signals';
import { OfferLabel } from '../offer-label/offer-label';

/** Chooses one of several offers by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-offer-picker',
  imports: [Combobox, OfferLabel, TextPipe],
  templateUrl: './offer-picker.html',
  styleUrl: './offer-picker.scss',
})
export class OfferPicker implements FormValueControl<string> {
  readonly offers = input.required<readonly Offer[]>();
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
    this.offers().map((offer) => ({
      value: offer.id,
      label: offerTitle(offer),
      hint: offer.buyerName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.offers().find(({ id }) => id === this.value()),
  );
}
