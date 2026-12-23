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
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';
import {
  NotificationCard,
  NotificationHighlight,
  NotificationInspector,
  NotificationLabel,
  NotificationTitlePipe,
} from '@marketplace/entities/notification/ui';

/** One record: notification, the way it looks across the market. */
@Component({
  selector: 'records-notification-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    NotificationCard,
    NotificationHighlight,
    NotificationInspector,
    NotificationLabel,
    NotificationTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './notification-record-page.html',
  styleUrl: './notification-record-page.scss',
})
export class NotificationRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(NotificationRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(NotificationLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Notification',
      description: 'One record: notification.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Notification>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<NotificationDraft>),
    );
    this.record.reload();
  }
}
