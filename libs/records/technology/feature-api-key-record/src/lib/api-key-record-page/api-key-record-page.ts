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
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';
import { ApiKey, ApiKeyDraft } from '@marketplace/entities/api-key/model';
import {
  ApiKeyCard,
  ApiKeyHighlight,
  ApiKeyInspector,
  ApiKeyLabel,
  ApiKeyTitlePipe,
} from '@marketplace/entities/api-key/ui';

/** One record: aPI key, the way it looks across the market. */
@Component({
  selector: 'records-api-key-record-page',
  imports: [
    Alert,
    ApiKeyCard,
    ApiKeyHighlight,
    ApiKeyInspector,
    ApiKeyLabel,
    ApiKeyTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './api-key-record-page.html',
  styleUrl: './api-key-record-page.scss',
})
export class ApiKeyRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ApiKeyRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ApiKeyLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'API key',
      description: 'One record: aPI key.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<ApiKey>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ApiKeyDraft>),
    );
    this.record.reload();
  }
}
