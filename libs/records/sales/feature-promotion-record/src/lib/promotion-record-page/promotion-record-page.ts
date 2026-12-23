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
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';
import {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import {
  PromotionCard,
  PromotionHighlight,
  PromotionInspector,
  PromotionLabel,
  PromotionTitlePipe,
} from '@marketplace/entities/promotion/ui';

/** One record: promotion, the way it looks across the market. */
@Component({
  selector: 'records-promotion-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PromotionCard,
    PromotionHighlight,
    PromotionInspector,
    PromotionLabel,
    PromotionTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './promotion-record-page.html',
  styleUrl: './promotion-record-page.scss',
})
export class PromotionRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(PromotionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(PromotionLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Promotion',
      description: 'One record: promotion.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Promotion>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<PromotionDraft>),
    );
    this.record.reload();
  }
}
