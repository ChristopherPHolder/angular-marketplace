import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** All requisitions as one table for paper, with sums below. */
@Component({
  selector: 'entity-requisition-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, RequisitionTitlePipe, TextPipe],
  templateUrl: './requisition-list-sheet.html',
  styleUrl: './requisition-list-sheet.scss',
})
export class RequisitionListSheet {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.requisitions();
    return {
      unitPrice: all.reduce(
        (total, one) => total + (one.unitPrice?.amount ?? 0),
        0,
      ),
      quantity: all.reduce((total, one) => total + (one.quantity ?? 0), 0),
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.requisitions().find((one) => one.unitPrice)?.unitPrice?.currency ??
      'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
