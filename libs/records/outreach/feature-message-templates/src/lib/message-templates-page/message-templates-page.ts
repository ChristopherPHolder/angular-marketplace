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
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';
import {
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateWays,
  MessageTemplateRow,
} from '@marketplace/entities/message-template/ui';

/** Every record of this kind: messages. */
@Component({
  selector: 'records-message-templates-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    MessageTemplateRow,
    MessageTemplateWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './message-templates-page.html',
  styleUrl: './message-templates-page.scss',
})
export class MessageTemplatesPage {
  private readonly repository = inject(MessageTemplateRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(MessageTemplateLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: MESSAGE_TEMPLATE_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Messages',
      description: 'Every record of this kind: messages.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<MessageTemplateDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
