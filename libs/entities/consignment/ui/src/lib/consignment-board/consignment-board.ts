import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONSIGNMENT_STATUSES,
  Consignment,
} from '@marketplace/entities/consignment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** Consignments in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-consignment-board',
  imports: [
    ConsignmentTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './consignment-board.html',
  styleUrl: './consignment-board.scss',
})
export class ConsignmentBoard {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CONSIGNMENT_STATUSES.map((status) => {
      const all = this.consignments().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.estimate?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.consignments().find((one) => one.estimate)?.estimate?.currency ??
      'EUR',
  );
}
