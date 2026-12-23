import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';
import {
  TICKET_STATUSES,
  TicketDraft,
} from '@marketplace/entities/ticket/model';
import { TicketWays, TicketRow } from '@marketplace/entities/ticket/ui';

/** Every record of this kind: tickets. */
@Component({
  selector: 'records-tickets-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TicketRow,
    TicketWays,
  ],
  templateUrl: './tickets-page.html',
  styleUrl: './tickets-page.scss',
})
export class TicketsPage {
  private readonly repository = inject(TicketRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-bookedAt',
    filters: ['status'],
  });
  protected readonly list = inject(TicketLoader).list(this.address.request);
  protected readonly orders = [{ value: '-bookedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: TICKET_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Tickets',
      description: 'Every record of this kind: tickets.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<TicketDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
