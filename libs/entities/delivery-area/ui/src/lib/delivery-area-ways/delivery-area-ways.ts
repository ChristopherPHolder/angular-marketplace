import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

import { DeliveryAreaBoard } from '../delivery-area-board/delivery-area-board';
import { DeliveryAreaComparison } from '../delivery-area-comparison/delivery-area-comparison';
import { DeliveryAreaBreakdown } from '../delivery-area-breakdown/delivery-area-breakdown';
import { DeliveryAreaFigures } from '../delivery-area-figures/delivery-area-figures';
import { DeliveryAreaListSheet } from '../delivery-area-list-sheet/delivery-area-list-sheet';
import { DeliveryAreaBulk } from '../delivery-area-bulk/delivery-area-bulk';

/** The delivery areas of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-delivery-area-ways',
  imports: [
    DeliveryAreaBoard,
    DeliveryAreaBreakdown,
    DeliveryAreaBulk,
    DeliveryAreaComparison,
    DeliveryAreaFigures,
    DeliveryAreaListSheet,
    TextPipe,
  ],
  templateUrl: './delivery-area-ways.html',
  styleUrl: './delivery-area-ways.scss',
})
export class DeliveryAreaWays {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: DeliveryArea['status'];
  }>();

  protected readonly way = signal('list');
}
