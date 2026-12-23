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
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerCard,
  PartnerHighlight,
  PartnerInspector,
  PartnerLabel,
  PartnerTile,
  PartnerTitlePipe,
} from '@marketplace/entities/partner/ui';

/** One record: partner, the way it looks across the market. */
@Component({
  selector: 'records-partner-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PartnerCard,
    PartnerHighlight,
    PartnerInspector,
    PartnerLabel,
    PartnerTile,
    PartnerTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './partner-record-page.html',
  styleUrl: './partner-record-page.scss',
})
export class PartnerRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(PartnerRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(PartnerLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Partner',
      description: 'One record: partner.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Partner>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<PartnerDraft>),
    );
    this.record.reload();
  }
}
