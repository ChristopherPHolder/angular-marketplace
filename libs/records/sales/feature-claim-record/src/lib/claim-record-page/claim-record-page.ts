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
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimCard,
  ClaimHighlight,
  ClaimInspector,
  ClaimLabel,
  ClaimTile,
  ClaimTitlePipe,
} from '@marketplace/entities/claim/ui';

/** One record: claim, the way it looks across the market. */
@Component({
  selector: 'records-claim-record-page',
  imports: [
    Alert,
    ClaimCard,
    ClaimHighlight,
    ClaimInspector,
    ClaimLabel,
    ClaimTile,
    ClaimTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './claim-record-page.html',
  styleUrl: './claim-record-page.scss',
})
export class ClaimRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ClaimRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ClaimLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Claim',
      description: 'One record: claim.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Claim>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ClaimDraft>),
    );
    this.record.reload();
  }
}
