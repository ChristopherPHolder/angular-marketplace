import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TrainingLoader,
  TrainingRepository,
} from '@marketplace/entities/training/data-access';
import {
  TRAINING_STATUSES,
  TrainingDraft,
} from '@marketplace/entities/training/model';
import { TrainingWays, TrainingRow } from '@marketplace/entities/training/ui';

/** Every record of this kind: trainings. */
@Component({
  selector: 'records-trainings-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TrainingRow,
    TrainingWays,
  ],
  templateUrl: './trainings-page.html',
  styleUrl: './trainings-page.scss',
})
export class TrainingsPage {
  private readonly repository = inject(TrainingRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'dueAt',
    filters: ['status'],
  });
  protected readonly list = inject(TrainingLoader).list(this.address.request);
  protected readonly orders = [{ value: 'dueAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: TRAINING_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Trainings',
      description: 'Every record of this kind: trainings.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<TrainingDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
