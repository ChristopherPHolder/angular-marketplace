import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Tree } from '@marketplace/design-system/tree';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CatalogStore,
  CategoriesStore,
} from '@marketplace/studio/catalog/data-access';
import { CategoryForm } from '../category-form/category-form';
import { freeSlug } from '@marketplace/toolkit/text';

/** The tree of categories, and one of them to change. */
@Component({
  selector: 'studio-categories-page',
  imports: [
    Alert,
    Badge,
    Button,
    CategoryForm,
    DragList,
    EmptyState,
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
    Tree,
  ],
  templateUrl: './categories-page.html',
  styleUrl: './categories-page.scss',
})
export class CategoriesPage {
  protected readonly store = inject(CategoriesStore);
  protected readonly catalog = inject(CatalogStore);
  private readonly texts = inject(Texts);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.catalog.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly chosen = signal<string | undefined>(undefined);
  protected readonly expanded = signal<readonly string[]>([]);
  protected readonly category = computed(() =>
    this.store.categories().find(({ id }) => id === this.chosen()),
  );
  protected readonly paths = computed(() =>
    this.store.categories().map(({ path }) => path),
  );
  /** Those that stand together with it. */
  protected readonly siblings = computed(() =>
    this.store.below(this.category()?.parentId),
  );

  protected readonly nameHandle = ({ name }: Category) =>
    this.texts.text('Move {category}', { category: name });
  protected readonly namePlace = (
    { name }: Category,
    place: number,
    total: number,
  ) =>
    this.texts.text('{category}, {place} of {total}', {
      category: name,
      place,
      total,
    });

  constructor() {
    describePage(() => ({
      title: 'Categories',
      description:
        'How buyers find their way. What you change here shows at once, not with the draft.',
      isPrivate: true,
    }));
  }

  protected add(): Promise<boolean> {
    return this.saving.run(async () => {
      const parent = this.chosen();
      const name = this.texts.text('New category');
      const id = await this.store.add(
        name,
        freeSlug(name, this.paths()),
        parent,
      );
      if (parent)
        this.expanded.update((open) => [...new Set([...open, parent])]);
      this.chosen.set(id);
    });
  }

  protected save(changes: Partial<CategoryDraft>): Promise<boolean> {
    return this.withChosen((id) => this.store.save(id, changes));
  }

  protected remove(): Promise<boolean> {
    return this.withChosen(async (id) => {
      await this.store.remove(id);
      this.chosen.set(undefined);
    });
  }

  protected sort(categories: readonly Category[]): Promise<boolean> {
    return this.saving.run(() => this.store.sort(categories));
  }

  private withChosen(does: (id: string) => Promise<void>): Promise<boolean> {
    return this.saving.run(async () => {
      const id = this.chosen();
      if (id) await does(id);
    });
  }
}
