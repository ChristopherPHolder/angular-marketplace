import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REQUISITION_STATUSES,
  Requisition,
} from '@marketplace/entities/requisition/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** Requisitions in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-requisition-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RequisitionTitlePipe,
    TextPipe,
  ],
  templateUrl: './requisition-board.html',
  styleUrl: './requisition-board.scss',
})
export class RequisitionBoard {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    REQUISITION_STATUSES.map((status) => {
      const all = this.requisitions().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce(
          (total, one) => total + (one.unitPrice?.amount ?? 0),
          0,
        ),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.requisitions().find((one) => one.unitPrice)?.unitPrice?.currency ??
      'EUR',
  );
}
