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
  RewardLoader,
  RewardRepository,
} from '@marketplace/entities/reward/data-access';
import { Reward, RewardDraft } from '@marketplace/entities/reward/model';
import {
  RewardCard,
  RewardHighlight,
  RewardInspector,
  RewardLabel,
  RewardTitlePipe,
} from '@marketplace/entities/reward/ui';

/** One record: reward, the way it looks across the market. */
@Component({
  selector: 'records-reward-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RewardCard,
    RewardHighlight,
    RewardInspector,
    RewardLabel,
    RewardTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './reward-record-page.html',
  styleUrl: './reward-record-page.scss',
})
export class RewardRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RewardRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RewardLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Reward',
      description: 'One record: reward.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Reward>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RewardDraft>),
    );
    this.record.reload();
  }
}
