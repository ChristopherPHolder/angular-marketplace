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
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import {
  CONVERSATION_STATUSES,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  ConversationWays,
  ConversationRow,
} from '@marketplace/entities/conversation/ui';

/** Every record of this kind: conversations. */
@Component({
  selector: 'records-conversations-page',
  imports: [
    Alert,
    ConversationRow,
    ConversationWays,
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
  ],
  templateUrl: './conversations-page.html',
  styleUrl: './conversations-page.scss',
})
export class ConversationsPage {
  private readonly repository = inject(ConversationRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-lastMessageAt',
    filters: ['status'],
  });
  protected readonly list = inject(ConversationLoader).list(
    this.address.request,
  );
  protected readonly orders = [
    { value: '-lastMessageAt', label: 'Usual order' },
  ];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: CONVERSATION_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Conversations',
      description: 'Every record of this kind: conversations.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ConversationDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
