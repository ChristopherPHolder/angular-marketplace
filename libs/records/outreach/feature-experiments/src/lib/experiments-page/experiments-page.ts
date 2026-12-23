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
  ExperimentLoader,
  ExperimentRepository,
} from '@marketplace/entities/experiment/data-access';
import {
  EXPERIMENT_STATUSES,
  ExperimentDraft,
} from '@marketplace/entities/experiment/model';
import {
  ExperimentWays,
  ExperimentRow,
} from '@marketplace/entities/experiment/ui';

/** Every record of this kind: experiments. */
@Component({
  selector: 'records-experiments-page',
  imports: [
    Alert,
    ErrorMessage,
    ExperimentRow,
    ExperimentWays,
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
  ],
  templateUrl: './experiments-page.html',
  styleUrl: './experiments-page.scss',
})
export class ExperimentsPage {
  private readonly repository = inject(ExperimentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status'],
  });
  protected readonly list = inject(ExperimentLoader).list(this.address.request);
  protected readonly orders = [{ value: '-startedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: EXPERIMENT_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Experiments',
      description: 'Every record of this kind: experiments.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ExperimentDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
