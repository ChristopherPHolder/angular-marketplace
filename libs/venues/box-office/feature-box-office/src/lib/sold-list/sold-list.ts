import { Component, computed, inject, input, output } from '@angular/core';
import { choiceIn } from '@marketplace/core/kinds/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import {
  Ticket,
  TICKET_PAID_WITH_OPTIONS,
} from '@marketplace/entities/ticket/model';
import { canGiveBack } from '@marketplace/venues/box-office/util';

/** Tickets that were sold at a desk. One can come back as long as nobody went in with it. */
@Component({
  selector: 'venues-sold-list',
  imports: [Badge, Button, MoneyPipe, TextPipe],
  template: `
    <ul>
      @for (row of rows(); track row.ticket.id) {
        <li [class.back]="row.isBack">
          <div>
            <strong>{{ row.ticket.eventName }}</strong>
            <span>{{ row.ticket.placeName }} · {{ row.ticket.number }}</span>
          </div>
          <div class="paid">
            <strong>{{ row.ticket.price | money }}</strong>
            <span>{{ row.how }}</span>
          </div>
          @if (row.isBack) {
            <ds-badge>{{ 'Given back' | text }}</ds-badge>
          } @else if (canManage() && row.canGiveBack) {
            <button
              dsButton
              type="button"
              variant="ghost"
              size="small"
              [attr.aria-label]="
                'Take back {name}' | text: { name: row.ticket.number }
              "
              (click)="taken.emit(row.ticket)"
            >
              {{ 'Take back' | text }}
            </button>
          }
        </li>
      }
    </ul>
  `,
  styleUrl: './sold-list.scss',
})
export class SoldList {
  readonly tickets = input.required<readonly Ticket[]>();
  readonly canManage = input(false);
  readonly taken = output<Ticket>();

  private readonly texts = inject(Texts);
  protected readonly rows = computed(() =>
    this.tickets().map((ticket) => ({
      ticket,
      isBack: ticket.status === 'cancelled',
      canGiveBack: canGiveBack(ticket),
      how: [
        ticket.desk,
        ticket.paidWith &&
          this.texts.text(
            choiceIn(TICKET_PAID_WITH_OPTIONS, ticket.paidWith).label,
          ),
      ]
        .filter(Boolean)
        .join(' · '),
    })),
  );
}
