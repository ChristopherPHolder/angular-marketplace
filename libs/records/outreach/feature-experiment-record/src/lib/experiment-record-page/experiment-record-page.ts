import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ExperimentLoader,
  ExperimentRepository,
} from '@marketplace/entities/experiment/data-access';
import {
  Experiment,
  ExperimentDraft,
} from '@marketplace/entities/experiment/model';
import {
  ExperimentCard,
  ExperimentHighlight,
  ExperimentInspector,
  ExperimentLabel,
  ExperimentTile,
  ExperimentTitlePipe,
} from '@marketplace/entities/experiment/ui';

/** One record: experiment, the way it looks across the market. */
@Component({
  selector: 'records-experiment-record-page',
  imports: [
    Alert,
    ErrorMessage,
    ExperimentCard,
    ExperimentHighlight,
    ExperimentInspector,
    ExperimentLabel,
    ExperimentTile,
    ExperimentTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './experiment-record-page.html',
  styleUrl: './experiment-record-page.scss',
})
export class ExperimentRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ExperimentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ExperimentLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Experiment',
      description: 'One record: experiment.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Experiment>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ExperimentDraft>),
    );
    this.record.reload();
  }
}
