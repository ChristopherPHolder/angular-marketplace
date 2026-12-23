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
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerCard,
  SellerHighlight,
  SellerInspector,
  SellerLabel,
  SellerTitlePipe,
} from '@marketplace/entities/seller/ui';

/** One record: seller, the way it looks across the market. */
@Component({
  selector: 'records-seller-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    SellerCard,
    SellerHighlight,
    SellerInspector,
    SellerLabel,
    SellerTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-record-page.html',
  styleUrl: './seller-record-page.scss',
})
export class SellerRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(SellerRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(SellerLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Seller',
      description: 'One record: seller.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Seller>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<SellerDraft>),
    );
    this.record.reload();
  }
}
