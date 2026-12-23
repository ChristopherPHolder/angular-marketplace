import { Component, computed, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { PageClock } from '@marketplace/core/layout/util';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Stat } from '@marketplace/design-system/stat';
import type { Ticket } from '@marketplace/entities/ticket/model';
import { addDays, toDay } from '@marketplace/toolkit/dates';
import { DeskStore } from '@marketplace/venues/box-office/data-access';
import { deskTotals, totalOf } from '@marketplace/venues/box-office/util';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { DeskEvents } from '../desk-events/desk-events';
import { SoldList } from '../sold-list/sold-list';

const DAYS_AHEAD = 7;

/** What is on sale, what every desk took today, and what comes back. */
@Component({
  selector: 'venues-box-office-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    DeskEvents,
    Dialog,
    ErrorMessage,
    FormField,
    Input,
    ListEmpty,
    ListToolbar,
    MoneyPipe,
    NumberPipe,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    SoldList,
    Stat,
    TextPipe,
  ],
  templateUrl: './box-office-page.html',
  styleUrl: './box-office-page.scss',
})
export class BoxOfficePage {
  private readonly events = inject(EventsStore);
  private readonly store = inject(DeskStore);
  private readonly permissions = inject(Permissions);
  private readonly market = inject(MarketStore);
  private readonly today = toDay(new Date(inject(PageClock).now()));

  protected readonly address = injectListAddress({
    sort: '',
    filters: ['day'],
  });
  protected readonly day = computed(() => {
    const { day } = this.address.filters();
    return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : this.today;
  });
  protected readonly isToday = computed(() => this.day() === this.today);
  protected readonly desk = this.store.desk;
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.box-office.manage'),
  );

  protected readonly coming = this.events.list(() => ({
    filters: {
      status: 'on-sale',
      startsAt: `${this.today}..${addDays(this.today, DAYS_AHEAD)}`,
    },
    sort: 'startsAt',
    pageSize: 50,
  }));
  protected readonly sales = this.store.soldOn(this.day);
  private readonly tickets = computed(() =>
    this.sales.hasValue() ? this.sales.value().items : [],
  );
  private readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly total = computed(() =>
    totalOf(this.tickets(), this.currency()),
  );
  protected readonly desks = computed(() =>
    deskTotals(this.tickets(), this.currency()),
  );
  protected readonly found = computed(() => {
    const wanted = this.address.text().trim().toLowerCase();
    return this.tickets().filter(
      ({ number, placeName, eventName }) =>
        !wanted ||
        `${number} ${placeName} ${eventName}`.toLowerCase().includes(wanted),
    );
  });

  /** Somebody wants to give this one back. */
  protected readonly returned = signal<Ticket | undefined>(undefined);
  protected readonly working = new Attempt();
  protected readonly done = signal('');

  constructor() {
    describePage(() => ({
      title: 'Box office',
      description:
        'What was sold at each desk today, and what is still to have.',
      isPrivate: true,
    }));
  }

  protected goTo(day: string): void {
    this.address.show({ day: day === this.today ? '' : day });
  }

  protected async takeBack(): Promise<void> {
    const ticket = this.returned();
    if (!ticket) return;
    this.done.set('');
    if (!(await this.working.run(() => this.store.takeBack(ticket)))) return;
    this.returned.set(undefined);
    this.done.set('The place is free again.');
  }
}
