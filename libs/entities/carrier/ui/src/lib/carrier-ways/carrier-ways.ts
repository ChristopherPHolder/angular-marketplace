import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

import { CarrierBoard } from '../carrier-board/carrier-board';
import { CarrierComparison } from '../carrier-comparison/carrier-comparison';
import { CarrierBreakdown } from '../carrier-breakdown/carrier-breakdown';
import { CarrierFigures } from '../carrier-figures/carrier-figures';
import { CarrierListSheet } from '../carrier-list-sheet/carrier-list-sheet';
import { CarrierBulk } from '../carrier-bulk/carrier-bulk';

/** The carriers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-carrier-ways',
  imports: [
    CarrierBoard,
    CarrierBreakdown,
    CarrierBulk,
    CarrierComparison,
    CarrierFigures,
    CarrierListSheet,
    TextPipe,
  ],
  templateUrl: './carrier-ways.html',
  styleUrl: './carrier-ways.scss',
})
export class CarrierWays {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Carrier['status'];
  }>();

  protected readonly way = signal('list');
}
