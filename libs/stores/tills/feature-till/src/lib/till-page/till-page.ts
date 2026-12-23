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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Till, TillStatus, tillTitle } from '@marketplace/entities/till/model';
import {
  TillHighlight,
  TillInspector,
  TillLabel,
  TillTile,
  TillTitlePipe,
} from '@marketplace/entities/till/ui';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import { TillPageFacts } from '../till-page-facts/till-page-facts';
import { TillPageStory } from '../till-page-story/till-page-story';

/** The float, the takings and who is at it. */
@Component({
  selector: 'stores-till-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    TillHighlight,
    TillInspector,
    TillLabel,
    TillPageFacts,
    TillPageStory,
    TillTile,
    TillTitlePipe,
  ],
  templateUrl: './till-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class TillPage {
  private readonly store = inject(TillsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('stores.tills.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly till = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.till.hasValue() && this.permissions.can('stores.tills.manage')
      ? this.store.steps(this.till.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const till = this.till.hasValue() ? this.till.value() : undefined;
      return {
        title: till ? tillTitle(till) : 'Till',
        description: till?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: TillStatus): Promise<void> {
    const till = this.till.value();
    if (!till) return;
    await this.moving.run(async () =>
      this.till.set(await this.store.move(till, status)),
    );
  }
  protected async save(changes: Partial<Till>): Promise<void> {
    const till = this.till.value();
    if (!till) return;
    await this.saving.run(async () =>
      this.till.set(await this.store.change(till.id, changes)),
    );
  }
}
