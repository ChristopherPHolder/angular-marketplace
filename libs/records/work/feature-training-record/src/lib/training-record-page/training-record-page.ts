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
  TrainingLoader,
  TrainingRepository,
} from '@marketplace/entities/training/data-access';
import { Training, TrainingDraft } from '@marketplace/entities/training/model';
import {
  TrainingCard,
  TrainingHighlight,
  TrainingInspector,
  TrainingLabel,
  TrainingTitlePipe,
} from '@marketplace/entities/training/ui';

/** One record: training, the way it looks across the market. */
@Component({
  selector: 'records-training-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TrainingCard,
    TrainingHighlight,
    TrainingInspector,
    TrainingLabel,
    TrainingTitlePipe,
  ],
  templateUrl: './training-record-page.html',
  styleUrl: './training-record-page.scss',
})
export class TrainingRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(TrainingRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(TrainingLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Training',
      description: 'One record: training.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Training>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<TrainingDraft>),
    );
    this.record.reload();
  }
}
