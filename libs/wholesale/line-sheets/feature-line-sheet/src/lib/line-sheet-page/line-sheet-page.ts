import { Component, computed, inject } from '@angular/core';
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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Catalog,
  CatalogStatus,
  catalogTitle,
} from '@marketplace/entities/catalog/model';
import {
  CatalogCard,
  CatalogHighlight,
  CatalogInspector,
  CatalogLabel,
  CatalogTitlePipe,
} from '@marketplace/entities/catalog/ui';
import { LineSheetsStore } from '@marketplace/wholesale/line-sheets/data-access';
import { LineSheetPageFacts } from '../line-sheet-page-facts/line-sheet-page-facts';
import { LineSheetPageStory } from '../line-sheet-page-story/line-sheet-page-story';

/** The articles, their wholesale prices and the order-by date. */
@Component({
  selector: 'wholesale-line-sheet-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CatalogCard,
    CatalogHighlight,
    CatalogInspector,
    CatalogLabel,
    CatalogTitlePipe,
    Each,
    LineSheetPageFacts,
    LineSheetPageStory,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './line-sheet-page.html',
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
export class LineSheetPage {
  private readonly store = inject(LineSheetsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('wholesale.line-sheets.manage'),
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
  protected readonly steps = computed(() =>
    this.catalog.hasValue() &&
    this.permissions.can('wholesale.line-sheets.manage')
      ? this.store.steps(this.catalog.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const catalog = this.catalog.hasValue()
        ? this.catalog.value()
        : undefined;
      return {
        title: catalog ? catalogTitle(catalog) : 'Line sheet',
        description: catalog?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: CatalogStatus): Promise<void> {
    const catalog = this.catalog.value();
    if (!catalog) return;
    await this.moving.run(async () =>
      this.catalog.set(await this.store.move(catalog, status)),
    );
  }
  protected async save(changes: Partial<Catalog>): Promise<void> {
    const catalog = this.catalog.value();
    if (!catalog) return;
    await this.saving.run(async () =>
      this.catalog.set(await this.store.change(catalog.id, changes)),
    );
  }
}
