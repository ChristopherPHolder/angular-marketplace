import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';
import { Ticket, TicketDraft } from '@marketplace/entities/ticket/model';
import {
  TicketCard,
  TicketHighlight,
  TicketInspector,
  TicketLabel,
  TicketTitlePipe,
} from '@marketplace/entities/ticket/ui';

/** One record: ticket, the way it looks across the market. */
@Component({
  selector: 'records-ticket-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TicketCard,
    TicketHighlight,
    TicketInspector,
    TicketLabel,
    TicketTitlePipe,
  ],
  templateUrl: './ticket-record-page.html',
  styleUrl: './ticket-record-page.scss',
})
export class TicketRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(TicketRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(TicketLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Ticket',
      description: 'One record: ticket.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Ticket>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<TicketDraft>),
    );
    this.record.reload();
  }
}
