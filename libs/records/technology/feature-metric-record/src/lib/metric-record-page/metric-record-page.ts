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
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricCard,
  MetricHighlight,
  MetricInspector,
  MetricLabel,
  MetricTile,
  MetricTitlePipe,
} from '@marketplace/entities/metric/ui';

/** One record: number, the way it looks across the market. */
@Component({
  selector: 'records-metric-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MetricCard,
    MetricHighlight,
    MetricInspector,
    MetricLabel,
    MetricTile,
    MetricTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './metric-record-page.html',
  styleUrl: './metric-record-page.scss',
})
export class MetricRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(MetricRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(MetricLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Number',
      description: 'One record: number.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Metric>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<MetricDraft>),
    );
    this.record.reload();
  }
}
