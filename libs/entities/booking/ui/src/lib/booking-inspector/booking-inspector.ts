import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Booking } from '@marketplace/entities/booking/model';

import { BookingDetailPanel } from '../booking-detail-panel/booking-detail-panel';
import { BookingPrintSheet } from '../booking-print-sheet/booking-print-sheet';
import { BookingQuickEdit } from '../booking-quick-edit/booking-quick-edit';
import { BookingActivity } from '../booking-activity/booking-activity';
import { BookingFlow } from '../booking-flow/booking-flow';

/** More ways to look at one booking. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-booking-inspector',
  imports: [
    BookingActivity,
    BookingDetailPanel,
    BookingFlow,
    BookingPrintSheet,
    BookingQuickEdit,
    TextPipe,
  ],
  templateUrl: './booking-inspector.html',
  styleUrl: './booking-inspector.scss',
})
export class BookingInspector {
  readonly booking = input.required<Booking>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Booking>>();

  protected readonly way = signal('');
}
