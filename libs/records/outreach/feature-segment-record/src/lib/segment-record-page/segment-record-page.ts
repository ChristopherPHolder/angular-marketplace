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
  SegmentLoader,
  SegmentRepository,
} from '@marketplace/entities/segment/data-access';
import { Segment, SegmentDraft } from '@marketplace/entities/segment/model';
import {
  SegmentCard,
  SegmentHighlight,
  SegmentInspector,
  SegmentLabel,
  SegmentTile,
  SegmentTitlePipe,
} from '@marketplace/entities/segment/ui';

/** One record: segment, the way it looks across the market. */
@Component({
  selector: 'records-segment-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    SegmentCard,
    SegmentHighlight,
    SegmentInspector,
    SegmentLabel,
    SegmentTile,
    SegmentTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './segment-record-page.html',
  styleUrl: './segment-record-page.scss',
})
export class SegmentRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(SegmentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(SegmentLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Segment',
      description: 'One record: segment.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Segment>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<SegmentDraft>),
    );
    this.record.reload();
  }
}
