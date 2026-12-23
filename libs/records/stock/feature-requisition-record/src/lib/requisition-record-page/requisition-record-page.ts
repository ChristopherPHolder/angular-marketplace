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
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import {
  Requisition,
  RequisitionDraft,
} from '@marketplace/entities/requisition/model';
import {
  RequisitionCard,
  RequisitionHighlight,
  RequisitionInspector,
  RequisitionLabel,
  RequisitionTile,
  RequisitionTitlePipe,
} from '@marketplace/entities/requisition/ui';

/** One record: requisition, the way it looks across the market. */
@Component({
  selector: 'records-requisition-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RequisitionCard,
    RequisitionHighlight,
    RequisitionInspector,
    RequisitionLabel,
    RequisitionTile,
    RequisitionTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './requisition-record-page.html',
  styleUrl: './requisition-record-page.scss',
})
export class RequisitionRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RequisitionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RequisitionLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Requisition',
      description: 'One record: requisition.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Requisition>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RequisitionDraft>),
    );
    this.record.reload();
  }
}
