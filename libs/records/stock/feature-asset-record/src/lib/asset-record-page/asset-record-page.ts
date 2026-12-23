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
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import { Asset, AssetDraft } from '@marketplace/entities/asset/model';
import {
  AssetCard,
  AssetHighlight,
  AssetInspector,
  AssetLabel,
  AssetTile,
  AssetTitlePipe,
} from '@marketplace/entities/asset/ui';

/** One record: thing to lend, the way it looks across the market. */
@Component({
  selector: 'records-asset-record-page',
  imports: [
    Alert,
    AssetCard,
    AssetHighlight,
    AssetInspector,
    AssetLabel,
    AssetTile,
    AssetTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './asset-record-page.html',
  styleUrl: './asset-record-page.scss',
})
export class AssetRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(AssetRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(AssetLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Thing to lend',
      description: 'One record: thing to lend.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Asset>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<AssetDraft>),
    );
    this.record.reload();
  }
}
