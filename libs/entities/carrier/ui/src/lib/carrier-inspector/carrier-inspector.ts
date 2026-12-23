import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

import { CarrierDetailPanel } from '../carrier-detail-panel/carrier-detail-panel';
import { CarrierPrintSheet } from '../carrier-print-sheet/carrier-print-sheet';
import { CarrierQuickEdit } from '../carrier-quick-edit/carrier-quick-edit';
import { CarrierFlow } from '../carrier-flow/carrier-flow';

/** More ways to look at one carrier. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-carrier-inspector',
  imports: [
    CarrierDetailPanel,
    CarrierFlow,
    CarrierPrintSheet,
    CarrierQuickEdit,
    TextPipe,
  ],
  templateUrl: './carrier-inspector.html',
  styleUrl: './carrier-inspector.scss',
})
export class CarrierInspector {
  readonly carrier = input.required<Carrier>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Carrier>>();

  protected readonly way = signal('');
}
