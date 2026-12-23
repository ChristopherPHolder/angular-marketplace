import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ADDRESS_USE_OPTIONS,
  Address,
} from '@marketplace/entities/address/model';

import { AddressTitlePipe } from '../address-title-pipe';

/** Everything about one address beside a list, in groups that fold. */
@Component({
  selector: 'entity-address-detail-panel',
  imports: [AddressTitlePipe, TextPipe],
  templateUrl: './address-detail-panel.html',
  styleUrl: './address-detail-panel.scss',
})
export class AddressDetailPanel {
  readonly address = input.required<Address>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ADDRESS_USE_OPTIONS = ADDRESS_USE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.address().id);
    this.copied.set(true);
  }
}
