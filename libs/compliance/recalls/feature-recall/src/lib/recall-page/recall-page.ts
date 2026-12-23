import { Component, computed, inject } from '@angular/core';
import { RecallsStore } from '@marketplace/compliance/recalls/data-access';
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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Recall,
  RecallStatus,
  recallTitle,
} from '@marketplace/entities/recall/model';
import {
  RecallCard,
  RecallHighlight,
  RecallInspector,
  RecallLabel,
  RecallTitlePipe,
} from '@marketplace/entities/recall/ui';
import { RecallPageFacts } from '../recall-page-facts/recall-page-facts';
import { RecallPageStory } from '../recall-page-story/recall-page-story';

/** What is wrong, what people should do, and what came back. */
@Component({
  selector: 'compliance-recall-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecallCard,
    RecallHighlight,
    RecallInspector,
    RecallLabel,
    RecallPageFacts,
    RecallPageStory,
    RecallTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './recall-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RecallPage {
  private readonly store = inject(RecallsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('compliance.recalls.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly recall = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.recall.hasValue() && this.permissions.can('compliance.recalls.manage')
      ? this.store.steps(this.recall.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const recall = this.recall.hasValue() ? this.recall.value() : undefined;
      return {
        title: recall ? recallTitle(recall) : 'Recall',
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
