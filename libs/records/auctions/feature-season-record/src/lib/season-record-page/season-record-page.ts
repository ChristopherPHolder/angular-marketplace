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
  SeasonLoader,
  SeasonRepository,
} from '@marketplace/entities/season/data-access';
import { Season, SeasonDraft } from '@marketplace/entities/season/model';
import {
  SeasonCard,
  SeasonHighlight,
  SeasonInspector,
  SeasonLabel,
  SeasonTitlePipe,
} from '@marketplace/entities/season/ui';

/** One record: season ticket, the way it looks across the market. */
@Component({
  selector: 'records-season-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    SeasonCard,
    SeasonHighlight,
    SeasonInspector,
    SeasonLabel,
    SeasonTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './season-record-page.html',
  styleUrl: './season-record-page.scss',
})
export class SeasonRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(SeasonRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(SeasonLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Season ticket',
      description: 'One record: season ticket.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Season>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<SeasonDraft>),
    );
    this.record.reload();
  }
}
