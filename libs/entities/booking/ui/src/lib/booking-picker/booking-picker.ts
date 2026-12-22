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
import { Booking, bookingTitle } from '@marketplace/entities/booking/model';

import type { FormValueControl } from '@angular/forms/signals';
import { BookingLabel } from '../booking-label/booking-label';

/** Chooses one of several bookings by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-booking-picker',
  imports: [BookingLabel, Combobox, TextPipe],
  templateUrl: './booking-picker.html',
  styleUrl: './booking-picker.scss',
})
export class BookingPicker implements FormValueControl<string> {
  readonly bookings = input.required<readonly Booking[]>();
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
    this.bookings().map((booking) => ({
      value: booking.id,
      label: bookingTitle(booking),
      hint: booking.guestName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.bookings().find(({ id }) => id === this.value()),
  );
}
