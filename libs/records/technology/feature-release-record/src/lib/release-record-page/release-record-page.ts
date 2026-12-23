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
  ReleaseLoader,
  ReleaseRepository,
} from '@marketplace/entities/release/data-access';
import { Release, ReleaseDraft } from '@marketplace/entities/release/model';
import {
  ReleaseCard,
  ReleaseHighlight,
  ReleaseInspector,
  ReleaseLabel,
  ReleaseTitlePipe,
} from '@marketplace/entities/release/ui';

/** One record: release, the way it looks across the market. */
@Component({
  selector: 'records-release-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReleaseCard,
    ReleaseHighlight,
    ReleaseInspector,
    ReleaseLabel,
    ReleaseTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './release-record-page.html',
  styleUrl: './release-record-page.scss',
})
export class ReleaseRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ReleaseRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ReleaseLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Release',
      description: 'One record: release.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Release>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ReleaseDraft>),
    );
    this.record.reload();
  }
}
