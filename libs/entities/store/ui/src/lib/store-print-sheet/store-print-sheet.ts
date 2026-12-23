import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

import { StoreLabel } from '../store-label/store-label';
import { StoreTitlePipe } from '../store-title-pipe';

/** One store on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-store-print-sheet',
  imports: [DatePipe, NumberPipe, StoreLabel, StoreTitlePipe, TextPipe],
  templateUrl: './store-print-sheet.html',
  styleUrl: './store-print-sheet.scss',
})
export class StorePrintSheet {
  readonly store = input.required<Store>();

  protected print(): void {
    globalThis.print?.();
  }
}
