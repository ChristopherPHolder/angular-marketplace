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
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import { Rental, RentalDraft } from '@marketplace/entities/rental/model';
import {
  RentalCard,
  RentalHighlight,
  RentalInspector,
  RentalLabel,
  RentalTile,
  RentalTitlePipe,
} from '@marketplace/entities/rental/ui';

/** One record: rental, the way it looks across the market. */
@Component({
  selector: 'records-rental-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RentalCard,
    RentalHighlight,
    RentalInspector,
    RentalLabel,
    RentalTile,
    RentalTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './rental-record-page.html',
  styleUrl: './rental-record-page.scss',
})
export class RentalRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RentalRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RentalLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Rental',
      description: 'One record: rental.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Rental>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RentalDraft>),
    );
    this.record.reload();
  }
}
