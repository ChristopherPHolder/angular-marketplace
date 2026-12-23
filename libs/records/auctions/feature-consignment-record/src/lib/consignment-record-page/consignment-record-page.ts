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
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import {
  Consignment,
  ConsignmentDraft,
} from '@marketplace/entities/consignment/model';
import {
  ConsignmentCard,
  ConsignmentHighlight,
  ConsignmentInspector,
  ConsignmentLabel,
  ConsignmentTitlePipe,
} from '@marketplace/entities/consignment/ui';

/** One record: consignment, the way it looks across the market. */
@Component({
  selector: 'records-consignment-record-page',
  imports: [
    Alert,
    ConsignmentCard,
    ConsignmentHighlight,
    ConsignmentInspector,
    ConsignmentLabel,
    ConsignmentTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './consignment-record-page.html',
  styleUrl: './consignment-record-page.scss',
})
export class ConsignmentRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ConsignmentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ConsignmentLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Consignment',
      description: 'One record: consignment.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Consignment>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ConsignmentDraft>),
    );
    this.record.reload();
  }
}
