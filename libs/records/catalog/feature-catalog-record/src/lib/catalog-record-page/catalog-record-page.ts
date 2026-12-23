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
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import { Catalog, CatalogDraft } from '@marketplace/entities/catalog/model';
import {
  CatalogCard,
  CatalogHighlight,
  CatalogInspector,
  CatalogLabel,
  CatalogTitlePipe,
} from '@marketplace/entities/catalog/ui';

/** One record: catalog, the way it looks across the market. */
@Component({
  selector: 'records-catalog-record-page',
  imports: [
    Alert,
    CatalogCard,
    CatalogHighlight,
    CatalogInspector,
    CatalogLabel,
    CatalogTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './catalog-record-page.html',
  styleUrl: './catalog-record-page.scss',
})
export class CatalogRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CatalogRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CatalogLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Catalog',
      description: 'One record: catalog.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Catalog>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<CatalogDraft>),
    );
    this.record.reload();
  }
}
