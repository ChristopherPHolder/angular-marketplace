import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import {
  BOOKING_STATUSES,
  BookingStatus,
  bookingOption,
} from '@marketplace/entities/booking/model';
import { Confirming } from '@marketplace/interactions/confirming';

const LABELS: Partial<Record<BookingStatus, string>> = {
  confirmed: 'Confirm',
  declined: 'Decline',
  cancelled: 'Cancel',
};

const REGRETTED: readonly BookingStatus[] = ['declined', 'cancelled'];

/**
 * The buttons for what can be done next with bookings. The first one stands
 * out, and what people may regret asks twice.
 */
@Component({
  selector: 'listing-viewings-next-steps',
  imports: [Button, Confirming, TextPipe],
  templateUrl: './viewings-next-steps.html',
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
      align-items: center;
    }
    .question {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      padding: calc(var(--space) * 2) calc(var(--space) * 3);
      border: 1px solid var(--color-danger);
      border-radius: var(--radius);
    }
  `,
})
export class ViewingsNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly BookingStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<BookingStatus>();

  protected readonly asking = signal<BookingStatus | undefined>(undefined);
  protected readonly steps = computed(() =>
    this.statuses().map((status) => ({
      status,
      label: LABELS[status] ?? bookingOption(BOOKING_STATUSES, status).label,
      isRegretted: REGRETTED.includes(status),
    })),
  );
}
