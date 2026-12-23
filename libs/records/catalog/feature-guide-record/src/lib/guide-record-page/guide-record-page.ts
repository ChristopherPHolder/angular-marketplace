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
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';
import {
  GuideCard,
  GuideHighlight,
  GuideInspector,
  GuideLabel,
  GuideTile,
  GuideTitlePipe,
} from '@marketplace/entities/guide/ui';

/** One record: guide, the way it looks across the market. */
@Component({
  selector: 'records-guide-record-page',
  imports: [
    Alert,
    ErrorMessage,
    GuideCard,
    GuideHighlight,
    GuideInspector,
    GuideLabel,
    GuideTile,
    GuideTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './guide-record-page.html',
  styleUrl: './guide-record-page.scss',
})
export class GuideRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(GuideRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(GuideLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Guide',
      description: 'One record: guide.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Guide>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<GuideDraft>),
    );
    this.record.reload();
  }
}
