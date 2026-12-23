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
  Cover,
  CoverStatus,
  coverTitle,
} from '@marketplace/entities/cover/model';
import {
  CoverCard,
  CoverHighlight,
  CoverInspector,
  CoverLabel,
  CoverTitlePipe,
} from '@marketplace/entities/cover/ui';
import { HomeStore } from '@marketplace/insurance/home/data-access';
import { CoverRecordPageFacts } from '../cover-record-page-facts/cover-record-page-facts';

/** Who is covered, for what and at what price. */
@Component({
  selector: 'insurance-cover-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CoverCard,
    CoverHighlight,
    CoverInspector,
    CoverLabel,
    CoverRecordPageFacts,
    CoverTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './cover-record-page.html',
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
export class CoverRecordPage {
  private readonly store = inject(HomeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('insurance.home.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly cover = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const cover = this.cover.hasValue() ? this.cover.value() : undefined;
    return [
      { label: 'From', at: cover?.startsAt },
      { label: 'Until', at: cover?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.cover.hasValue() && this.permissions.can('insurance.home.manage')
      ? this.store.steps(this.cover.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const cover = this.cover.hasValue() ? this.cover.value() : undefined;
      return {
        title: cover ? coverTitle(cover) : 'Cover record',
        description: 'Who is covered, for what and at what price.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: CoverStatus): Promise<void> {
    const cover = this.cover.value();
    if (!cover) return;
    await this.moving.run(async () =>
      this.cover.set(await this.store.move(cover, status)),
    );
  }
  protected async save(changes: Partial<Cover>): Promise<void> {
    const cover = this.cover.value();
    if (!cover) return;
    await this.saving.run(async () =>
      this.cover.set(await this.store.change(cover.id, changes)),
    );
  }
}
