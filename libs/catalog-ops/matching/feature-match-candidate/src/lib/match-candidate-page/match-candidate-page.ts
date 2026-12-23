import { Component, computed, inject } from '@angular/core';
import { MatchingStore } from '@marketplace/catalog-ops/matching/data-access';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Item, ItemStatus, itemTitle } from '@marketplace/entities/item/model';
import {
  ItemHighlight,
  ItemInspector,
  ItemLabel,
  ItemTitlePipe,
} from '@marketplace/entities/item/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { MatchCandidatePageFacts } from '../match-candidate-page-facts/match-candidate-page-facts';
import { MatchCandidatePageStory } from '../match-candidate-page-story/match-candidate-page-story';

/** Both side by side, with differences marked. */
@Component({
  selector: 'catalog-ops-match-candidate-page',
  imports: [
    ActionsMenu,
    Alert,
    ItemHighlight,
    ItemInspector,
    ItemLabel,
    ItemTitlePipe,
    ListingCollection,
    LoadFailure,
    LoadingState,
    MatchCandidatePageFacts,
    MatchCandidatePageStory,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './match-candidate-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class MatchCandidatePage {
  private readonly store = inject(MatchingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('catalog-ops.matching.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly item = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly steps = computed(() =>
    this.item.hasValue() && this.permissions.can('catalog-ops.matching.manage')
      ? this.store.steps(this.item.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const item = this.item.hasValue() ? this.item.value() : undefined;
      return {
        title: item ? itemTitle(item) : 'Match candidate',
        description: item?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ItemStatus): Promise<void> {
    const item = this.item.value();
    if (!item) return;
    await this.moving.run(async () =>
      this.item.set(await this.store.move(item, status)),
    );
  }
  protected async save(changes: Partial<Item>): Promise<void> {
    const item = this.item.value();
    if (!item) return;
    await this.saving.run(async () =>
      this.item.set(await this.store.change(item.id, changes)),
    );
  }
}
