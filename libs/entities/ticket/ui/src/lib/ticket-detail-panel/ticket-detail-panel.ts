import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TICKET_CHANNEL_OPTIONS,
  TICKET_PAID_WITH_OPTIONS,
  Ticket,
} from '@marketplace/entities/ticket/model';

import { TicketTitlePipe } from '../ticket-title-pipe';

/** Everything about one ticket beside a list, in groups that fold. */
@Component({
  selector: 'entity-ticket-detail-panel',
  imports: [DatePipe, MoneyPipe, TextPipe, TicketTitlePipe],
  templateUrl: './ticket-detail-panel.html',
  styleUrl: './ticket-detail-panel.scss',
})
export class TicketDetailPanel {
  readonly ticket = input.required<Ticket>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TICKET_CHANNEL_OPTIONS = TICKET_CHANNEL_OPTIONS;
  protected readonly TICKET_PAID_WITH_OPTIONS = TICKET_PAID_WITH_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.ticket().id);
    this.copied.set(true);
  }
}
