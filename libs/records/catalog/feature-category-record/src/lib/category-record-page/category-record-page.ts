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
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryCard,
  CategoryHighlight,
  CategoryInspector,
  CategoryLabel,
  CategoryTile,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';

/** One record: category, the way it looks across the market. */
@Component({
  selector: 'records-category-record-page',
  imports: [
    Alert,
    CategoryCard,
    CategoryHighlight,
    CategoryInspector,
    CategoryLabel,
    CategoryTile,
    CategoryTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './category-record-page.html',
  styleUrl: './category-record-page.scss',
})
export class CategoryRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CategoryRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CategoryLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Category',
      description: 'One record: category.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Category>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<CategoryDraft>),
    );
    this.record.reload();
  }
}
