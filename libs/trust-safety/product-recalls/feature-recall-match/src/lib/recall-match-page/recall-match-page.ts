import { Component, computed, inject } from '@angular/core';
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
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  Recall,
  RecallStatus,
  recallTitle,
} from '@marketplace/entities/recall/model';
import {
  RecallHighlight,
  RecallInspector,
  RecallLabel,
  RecallTitlePipe,
} from '@marketplace/entities/recall/ui';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import { RecallMatchPageFacts } from '../recall-match-page-facts/recall-match-page-facts';
import { RecallMatchPageStory } from '../recall-match-page-story/recall-match-page-story';

/** What is wrong with the product and which sales are affected. */
@Component({
  selector: 'trust-safety-recall-match-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecallHighlight,
    RecallInspector,
    RecallLabel,
    RecallMatchPageFacts,
    RecallMatchPageStory,
    RecallTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './recall-match-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RecallMatchPage {
  private readonly store = inject(ProductRecallsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('trust-safety.product-recalls.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly recall = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly steps = computed(() =>
    this.recall.hasValue() &&
    this.permissions.can('trust-safety.product-recalls.manage')
      ? this.store.steps(this.recall.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const recall = this.recall.hasValue() ? this.recall.value() : undefined;
      return {
        title: recall ? recallTitle(recall) : 'Recall match',
        description: recall?.reason,
        isPrivate: true,
      };
    });
  }

  protected async move(status: RecallStatus): Promise<void> {
    const recall = this.recall.value();
    if (!recall) return;
    await this.moving.run(async () =>
      this.recall.set(await this.store.move(recall, status)),
    );
  }
  protected async save(changes: Partial<Recall>): Promise<void> {
    const recall = this.recall.value();
    if (!recall) return;
    await this.saving.run(async () =>
      this.recall.set(await this.store.change(recall.id, changes)),
    );
  }
}
