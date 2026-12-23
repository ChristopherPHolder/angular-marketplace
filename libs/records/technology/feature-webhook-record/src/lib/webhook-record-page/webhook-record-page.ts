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
  WebhookLoader,
  WebhookRepository,
} from '@marketplace/entities/webhook/data-access';
import { Webhook, WebhookDraft } from '@marketplace/entities/webhook/model';
import {
  WebhookCard,
  WebhookHighlight,
  WebhookInspector,
  WebhookLabel,
  WebhookTitlePipe,
} from '@marketplace/entities/webhook/ui';

/** One record: webhook, the way it looks across the market. */
@Component({
  selector: 'records-webhook-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WebhookCard,
    WebhookHighlight,
    WebhookInspector,
    WebhookLabel,
    WebhookTitlePipe,
  ],
  templateUrl: './webhook-record-page.html',
  styleUrl: './webhook-record-page.scss',
})
export class WebhookRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(WebhookRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(WebhookLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Webhook',
      description: 'One record: webhook.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Webhook>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<WebhookDraft>),
    );
    this.record.reload();
  }
}
