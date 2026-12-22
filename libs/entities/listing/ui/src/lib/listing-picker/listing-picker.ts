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
import { Listing, listingTitle } from '@marketplace/entities/listing/model';

import type { FormValueControl } from '@angular/forms/signals';
import { ListingLabel } from '../listing-label/listing-label';

/** Chooses one of several listings by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-listing-picker',
  imports: [Combobox, ListingLabel, TextPipe],
  templateUrl: './listing-picker.html',
  styleUrl: './listing-picker.scss',
})
export class ListingPicker implements FormValueControl<string> {
  readonly listings = input.required<readonly Listing[]>();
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
    this.listings().map((listing) => ({
      value: listing.id,
      label: listingTitle(listing),
      hint: listing.sellerName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.listings().find(({ id }) => id === this.value()),
  );
}
