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
  CoverLoader,
  CoverRepository,
} from '@marketplace/entities/cover/data-access';
import { Cover, CoverDraft } from '@marketplace/entities/cover/model';
import {
  CoverCard,
  CoverHighlight,
  CoverInspector,
  CoverLabel,
  CoverTitlePipe,
} from '@marketplace/entities/cover/ui';

/** One record: cover, the way it looks across the market. */
@Component({
  selector: 'records-cover-record-page',
  imports: [
    Alert,
    CoverCard,
    CoverHighlight,
    CoverInspector,
    CoverLabel,
    CoverTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './cover-record-page.html',
  styleUrl: './cover-record-page.scss',
})
export class CoverRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CoverRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CoverLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Cover',
      description: 'One record: cover.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Cover>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<CoverDraft>),
    );
    this.record.reload();
  }
}
