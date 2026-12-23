import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { CARRIER_STATUSES, Carrier } from '@marketplace/entities/carrier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CarrierTitlePipe } from '../carrier-title-pipe';

/** Carriers in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-carrier-board',
  imports: [CarrierTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './carrier-board.html',
  styleUrl: './carrier-board.scss',
})
export class CarrierBoard {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CARRIER_STATUSES.map((status) => {
      const all = this.carriers().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.maxWeight ?? 0), 0),
      };
    }),
  );
}
