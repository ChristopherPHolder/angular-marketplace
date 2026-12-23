import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Address } from '@marketplace/entities/address/model';

import { AddressDetailPanel } from '../address-detail-panel/address-detail-panel';
import { AddressPrintSheet } from '../address-print-sheet/address-print-sheet';
import { AddressQuickEdit } from '../address-quick-edit/address-quick-edit';

/** More ways to look at one address. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-address-inspector',
  imports: [AddressDetailPanel, AddressPrintSheet, AddressQuickEdit, TextPipe],
  templateUrl: './address-inspector.html',
  styleUrl: './address-inspector.scss',
})
export class AddressInspector {
  readonly address = input.required<Address>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Address>>();

  protected readonly way = signal('');
}
