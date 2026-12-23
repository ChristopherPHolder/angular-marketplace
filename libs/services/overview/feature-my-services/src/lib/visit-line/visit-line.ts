import { Component, booleanAttribute, input } from '@angular/core';
import {
  DatePipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Booking } from '@marketplace/entities/booking/model';

/** A day somebody comes to have a look, or came. */
@Component({
  selector: 'services-visit-line',
  imports: [DatePipe, Icon, Link, MarketLink, TextPipe, TimePipe],
  template: `
    @let one = visit();
    <ds-icon [name]="isOver() ? 'check' : 'calendar'" [size]="24" />
    <time [attr.datetime]="one.startsAt"
      >{{ one.startsAt | date }}, {{ one.startsAt | time }}</time
    >
    <span>
      @if (opens()) {
        <a
          dsLink
          [coreMarketLink]="'services/inspections/inspection/' + one.id"
          >{{ one.listingName }}</a
        >
      } @else {
        {{ one.listingName }}
      }
      · {{ isOver() ? (one.note ?? '' | text) : one.place }}
    </span>
  `,
  styleUrl: './visit-line.scss',
})
export class VisitLine {
  readonly visit = input.required<Booking>();
  readonly isOver = input(false, { transform: booleanAttribute });
  /** Only in a market where a visit has a page of its own. */
  readonly opens = input(false, { transform: booleanAttribute });
}
