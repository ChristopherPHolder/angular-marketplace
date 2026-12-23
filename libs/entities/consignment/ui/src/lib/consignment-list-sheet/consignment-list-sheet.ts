import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** All consignments as one table for paper, with sums below. */
@Component({
  selector: 'entity-consignment-list-sheet',
  imports: [ConsignmentTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './consignment-list-sheet.html',
  styleUrl: './consignment-list-sheet.scss',
})
export class ConsignmentListSheet {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.consignments();
    return {
      estimate: all.reduce(
        (total, one) => total + (one.estimate?.amount ?? 0),
        0,
      ),
      reserve: all.reduce(
        (total, one) => total + (one.reserve?.amount ?? 0),
        0,
      ),
      pieces: all.reduce((total, one) => total + (one.pieces ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.consignments().find((one) => one.estimate)?.estimate?.currency ??
      'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
