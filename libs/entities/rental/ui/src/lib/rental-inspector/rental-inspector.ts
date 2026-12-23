import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

import { RentalDetailPanel } from '../rental-detail-panel/rental-detail-panel';
import { RentalPrintSheet } from '../rental-print-sheet/rental-print-sheet';
import { RentalQuickEdit } from '../rental-quick-edit/rental-quick-edit';
import { RentalActivity } from '../rental-activity/rental-activity';
import { RentalFlow } from '../rental-flow/rental-flow';

/** More ways to look at one rental. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-rental-inspector',
  imports: [
    RentalActivity,
    RentalDetailPanel,
    RentalFlow,
    RentalPrintSheet,
    RentalQuickEdit,
    TextPipe,
  ],
  templateUrl: './rental-inspector.html',
  styleUrl: './rental-inspector.scss',
})
export class RentalInspector {
  readonly rental = input.required<Rental>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Rental>>();

  protected readonly way = signal('');
}
