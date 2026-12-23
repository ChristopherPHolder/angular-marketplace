import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

import { CarrierLabel } from '../carrier-label/carrier-label';
import { CarrierTitlePipe } from '../carrier-title-pipe';

/** One carrier on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-carrier-print-sheet',
  imports: [CarrierLabel, CarrierTitlePipe, NumberPipe, TextPipe],
  templateUrl: './carrier-print-sheet.html',
  styleUrl: './carrier-print-sheet.scss',
})
export class CarrierPrintSheet {
  readonly carrier = input.required<Carrier>();

  protected print(): void {
    globalThis.print?.();
  }
}
