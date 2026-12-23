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
  SubscriptionLoader,
  SubscriptionRepository,
} from '@marketplace/entities/subscription/data-access';
import {
  Subscription,
  SubscriptionDraft,
} from '@marketplace/entities/subscription/model';
import {
  SubscriptionCard,
  SubscriptionHighlight,
  SubscriptionInspector,
  SubscriptionLabel,
  SubscriptionTitlePipe,
} from '@marketplace/entities/subscription/ui';

/** One record: subscription, the way it looks across the market. */
@Component({
  selector: 'records-subscription-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    SubscriptionCard,
    SubscriptionHighlight,
    SubscriptionInspector,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-record-page.html',
  styleUrl: './subscription-record-page.scss',
})
export class SubscriptionRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(SubscriptionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(SubscriptionLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Subscription',
      description: 'One record: subscription.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Subscription>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<SubscriptionDraft>),
    );
    this.record.reload();
  }
}
