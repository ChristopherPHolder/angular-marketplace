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
  ApiRequestLoader,
  ApiRequestRepository,
} from '@marketplace/entities/api-request/data-access';
import {
  ApiRequest,
  ApiRequestDraft,
} from '@marketplace/entities/api-request/model';
import {
  ApiRequestCard,
  ApiRequestHighlight,
  ApiRequestInspector,
  ApiRequestLabel,
  ApiRequestTitlePipe,
} from '@marketplace/entities/api-request/ui';

/** One record: request, the way it looks across the market. */
@Component({
  selector: 'records-api-request-record-page',
  imports: [
    Alert,
    ApiRequestCard,
    ApiRequestHighlight,
    ApiRequestInspector,
    ApiRequestLabel,
    ApiRequestTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './api-request-record-page.html',
  styleUrl: './api-request-record-page.scss',
})
export class ApiRequestRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ApiRequestRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ApiRequestLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Request',
      description: 'One record: request.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<ApiRequest>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ApiRequestDraft>),
    );
    this.record.reload();
  }
}
