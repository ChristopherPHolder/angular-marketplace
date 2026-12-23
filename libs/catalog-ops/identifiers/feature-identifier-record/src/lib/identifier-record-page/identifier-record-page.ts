import { Component, computed, inject } from '@angular/core';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Item, itemTitle } from '@marketplace/entities/item/model';
import {
  ItemHighlight,
  ItemInspector,
  ItemLabel,
  ItemTile,
  ItemTitlePipe,
} from '@marketplace/entities/item/ui';
import { IdentifierRecordPageFacts } from '../identifier-record-page-facts/identifier-record-page-facts';
import { IdentifierRecordPageStory } from '../identifier-record-page-story/identifier-record-page-story';

/** The codes, where they came from and conflicts. */
@Component({
  selector: 'catalog-ops-identifier-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    IdentifierRecordPageFacts,
    IdentifierRecordPageStory,
    ItemHighlight,
    ItemInspector,
    ItemLabel,
    ItemTile,
    ItemTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './identifier-record-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class IdentifierRecordPage {
  private readonly store = inject(IdentifiersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('catalog-ops.identifiers.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly item = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const item = this.item.hasValue() ? this.item.value() : undefined;
      return {
        title: item ? itemTitle(item) : 'Identifier record',
        description: item?.description,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Item>): Promise<void> {
    const item = this.item.value();
    if (!item) return;
    await this.saving.run(async () =>
      this.item.set(await this.store.change(item.id, changes)),
    );
  }
}
