import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Seller } from '@marketplace/entities/seller/model';

import { SellerDetailPanel } from '../seller-detail-panel/seller-detail-panel';
import { SellerPrintSheet } from '../seller-print-sheet/seller-print-sheet';
import { SellerQuickEdit } from '../seller-quick-edit/seller-quick-edit';
import { SellerActivity } from '../seller-activity/seller-activity';
import { SellerFlow } from '../seller-flow/seller-flow';

/** More ways to look at one seller. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-seller-inspector',
  imports: [
    SellerActivity,
    SellerDetailPanel,
    SellerFlow,
    SellerPrintSheet,
    SellerQuickEdit,
    TextPipe,
  ],
  templateUrl: './seller-inspector.html',
  styleUrl: './seller-inspector.scss',
})
export class SellerInspector {
  readonly seller = input.required<Seller>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Seller>>();

  protected readonly way = signal('');
}
