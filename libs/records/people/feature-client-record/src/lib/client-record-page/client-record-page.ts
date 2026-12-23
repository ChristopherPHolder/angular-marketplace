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
  ClientLoader,
  ClientRepository,
} from '@marketplace/entities/client/data-access';
import { Client, ClientDraft } from '@marketplace/entities/client/model';
import {
  ClientCard,
  ClientHighlight,
  ClientInspector,
  ClientLabel,
  ClientTitlePipe,
} from '@marketplace/entities/client/ui';

/** One record: client, the way it looks across the market. */
@Component({
  selector: 'records-client-record-page',
  imports: [
    Alert,
    ClientCard,
    ClientHighlight,
    ClientInspector,
    ClientLabel,
    ClientTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './client-record-page.html',
  styleUrl: './client-record-page.scss',
})
export class ClientRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ClientRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ClientLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Client',
      description: 'One record: client.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Client>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ClientDraft>),
    );
    this.record.reload();
  }
}
