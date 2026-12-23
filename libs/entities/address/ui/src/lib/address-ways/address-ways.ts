import { Component, booleanAttribute, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Address } from '@marketplace/entities/address/model';

import { AddressPlot } from '../address-plot/address-plot';
import { AddressBreakdown } from '../address-breakdown/address-breakdown';
import { AddressListSheet } from '../address-list-sheet/address-list-sheet';
import { AddressBulk } from '../address-bulk/address-bulk';

/** The addresses of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-address-ways',
  imports: [
    AddressBreakdown,
    AddressBulk,
    AddressListSheet,
    AddressPlot,
    TextPipe,
  ],
  templateUrl: './address-ways.html',
  styleUrl: './address-ways.scss',
})
export class AddressWays {
  readonly addresses = input.required<readonly Address[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly way = signal('list');
}
