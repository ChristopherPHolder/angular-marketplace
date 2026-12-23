import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ADDRESS_USE_OPTIONS,
  Address,
} from '@marketplace/entities/address/model';

import { AddressTitlePipe } from '../address-title-pipe';

/** One address on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-address-print-sheet',
  imports: [AddressTitlePipe, TextPipe],
  templateUrl: './address-print-sheet.html',
  styleUrl: './address-print-sheet.scss',
})
export class AddressPrintSheet {
  readonly address = input.required<Address>();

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
