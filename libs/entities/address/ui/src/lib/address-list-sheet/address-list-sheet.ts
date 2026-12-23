import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ADDRESS_USE_OPTIONS,
  Address,
} from '@marketplace/entities/address/model';

import { AddressTitlePipe } from '../address-title-pipe';

/** All addresses as one table for paper, with sums below. */
@Component({
  selector: 'entity-address-list-sheet',
  imports: [AddressTitlePipe, NumberPipe, TextPipe],
  templateUrl: './address-list-sheet.html',
  styleUrl: './address-list-sheet.scss',
})
export class AddressListSheet {
  readonly addresses = input.required<readonly Address[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ADDRESS_USE_OPTIONS = ADDRESS_USE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
