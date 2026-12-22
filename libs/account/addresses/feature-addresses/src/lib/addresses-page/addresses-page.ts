import { Component, inject, signal } from '@angular/core';
import {
  AddressAnswers,
  AddressesStore,
} from '@marketplace/account/addresses/data-access';
import { AddressForm } from '@marketplace/account/addresses/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Address } from '@marketplace/entities/address/model';
import { AddressSkeleton } from '@marketplace/entities/address/ui';
import { AddressesPageList } from '../addresses-page-list/addresses-page-list';

/** Where we send things, and where the invoice goes. */
@Component({
  selector: 'account-addresses-page',
  imports: [
    AddressForm,
    AddressSkeleton,
    AddressesPageList,
    Alert,
    Button,
    Drawer,
    EmptyState,
    ErrorMessage,
    Icon,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './addresses-page.html',
  styles: `
    .add {
      margin-block-end: calc(var(--space) * 5);
    }
    ds-alert {
      display: block;
      margin-block: calc(var(--space) * 4);
    }
  `,
})
export class AddressesPage {
  private readonly store = inject(AddressesStore);

  protected readonly addresses = this.store.mine();
  protected readonly working = new Attempt();
  protected readonly isOpen = signal(false);
  /** The one in the form. A new one when there is none. */
  protected readonly edited = signal<Address | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Addresses',
      description: 'Where we send things, and where the invoice goes.',
      isPrivate: true,
    }));
  }

  protected open(address?: Address): void {
    this.edited.set(address);
    this.isOpen.set(true);
  }

  protected async save(answers: AddressAnswers): Promise<void> {
    const id = this.edited()?.id;
    const isSaved = await this.working.run(() =>
      id ? this.store.change(id, answers) : this.store.add(answers),
    );
    if (isSaved) this.isOpen.set(false);
  }

  protected remove({ id }: Address): void {
    void this.working.run(() => this.store.remove(id));
  }

  protected prefer({ id }: Address): void {
    void this.working.run(() => this.store.change(id, { preferred: true }));
  }
}
