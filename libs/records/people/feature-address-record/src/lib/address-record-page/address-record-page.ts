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
  AddressLoader,
  AddressRepository,
} from '@marketplace/entities/address/data-access';
import { Address, AddressDraft } from '@marketplace/entities/address/model';
import {
  AddressCard,
  AddressHighlight,
  AddressInspector,
  AddressLabel,
  AddressTitlePipe,
} from '@marketplace/entities/address/ui';

/** One record: address, the way it looks across the market. */
@Component({
  selector: 'records-address-record-page',
  imports: [
    AddressCard,
    AddressHighlight,
    AddressInspector,
    AddressLabel,
    AddressTitlePipe,
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './address-record-page.html',
  styleUrl: './address-record-page.scss',
})
export class AddressRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(AddressRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(AddressLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Address',
      description: 'One record: address.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Address>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<AddressDraft>),
    );
    this.record.reload();
  }
}
