import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

import { PriceListDetailPanel } from '../price-list-detail-panel/price-list-detail-panel';
import { PriceListPrintSheet } from '../price-list-print-sheet/price-list-print-sheet';
import { PriceListQuickEdit } from '../price-list-quick-edit/price-list-quick-edit';
import { PriceListActivity } from '../price-list-activity/price-list-activity';
import { PriceListFlow } from '../price-list-flow/price-list-flow';

/** More ways to look at one price list. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-price-list-inspector',
  imports: [
    PriceListActivity,
    PriceListDetailPanel,
    PriceListFlow,
    PriceListPrintSheet,
    PriceListQuickEdit,
    TextPipe,
  ],
  templateUrl: './price-list-inspector.html',
  styleUrl: './price-list-inspector.scss',
})
export class PriceListInspector {
  readonly priceList = input.required<PriceList>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<PriceList>>();

  protected readonly way = signal('');
}
