import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

import { CarrierTitlePipe } from '../carrier-title-pipe';

/** All carriers as one table for paper, with sums below. */
@Component({
  selector: 'entity-carrier-list-sheet',
  imports: [CarrierTitlePipe, NumberPipe, TextPipe],
  templateUrl: './carrier-list-sheet.html',
  styleUrl: './carrier-list-sheet.scss',
})
export class CarrierListSheet {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.carriers();
    return {
      maxWeight: all.reduce((total, one) => total + (one.maxWeight ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
