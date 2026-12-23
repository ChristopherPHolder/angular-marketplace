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
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  ConversationCard,
  ConversationHighlight,
  ConversationInspector,
  ConversationLabel,
  ConversationTile,
  ConversationTitlePipe,
} from '@marketplace/entities/conversation/ui';

/** One record: conversation, the way it looks across the market. */
@Component({
  selector: 'records-conversation-record-page',
  imports: [
    Alert,
    ConversationCard,
    ConversationHighlight,
    ConversationInspector,
    ConversationLabel,
    ConversationTile,
    ConversationTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './conversation-record-page.html',
  styleUrl: './conversation-record-page.scss',
})
export class ConversationRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ConversationRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ConversationLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Conversation',
      description: 'One record: conversation.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Conversation>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ConversationDraft>),
    );
    this.record.reload();
  }
}
