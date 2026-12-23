import { Component, computed, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Catalog, catalogTitle } from '@marketplace/entities/catalog/model';
import {
  CatalogCard,
  CatalogHighlight,
  CatalogInspector,
  CatalogLabel,
  CatalogTitlePipe,
} from '@marketplace/entities/catalog/ui';
import { AssignedCatalogPageFacts } from '../assigned-catalog-page-facts/assigned-catalog-page-facts';
import { AssignedCatalogPageStory } from '../assigned-catalog-page-story/assigned-catalog-page-story';

/** Its products, its prices and its accounts. */
@Component({
  selector: 'contract-pricing-assigned-catalog-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    AssignedCatalogPageFacts,
    AssignedCatalogPageStory,
    CatalogCard,
    CatalogHighlight,
    CatalogInspector,
    CatalogLabel,
    CatalogTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './assigned-catalog-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AssignedCatalogPage {
  private readonly store = inject(CatalogsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('contract-pricing.catalogs.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly catalog = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const catalog = this.catalog.hasValue() ? this.catalog.value() : undefined;
    return [
      { label: 'Valid until', at: catalog?.validUntil },
      { label: 'Updated', at: catalog?.updatedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const catalog = this.catalog.hasValue()
        ? this.catalog.value()
        : undefined;
      return {
        title: catalog ? catalogTitle(catalog) : 'Assigned catalog',
        description: catalog?.summary,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Catalog>): Promise<void> {
    const catalog = this.catalog.value();
    if (!catalog) return;
    await this.saving.run(async () =>
      this.catalog.set(await this.store.change(catalog.id, changes)),
    );
  }
}
