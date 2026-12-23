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
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateCard,
  MessageTemplateHighlight,
  MessageTemplateInspector,
  MessageTemplateLabel,
  MessageTemplateTile,
  MessageTemplateTitlePipe,
} from '@marketplace/entities/message-template/ui';

/** One record: message, the way it looks across the market. */
@Component({
  selector: 'records-message-template-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MessageTemplateCard,
    MessageTemplateHighlight,
    MessageTemplateInspector,
    MessageTemplateLabel,
    MessageTemplateTile,
    MessageTemplateTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './message-template-record-page.html',
  styleUrl: './message-template-record-page.scss',
})
export class MessageTemplateRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(MessageTemplateRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(MessageTemplateLoader).one(() =>
    this.id(),
  );

  constructor() {
    describePage(() => ({
      title: 'Message',
      description: 'One record: message.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<MessageTemplate>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(
        this.id(),
        changes as Partial<MessageTemplateDraft>,
      ),
    );
    this.record.reload();
  }
}
