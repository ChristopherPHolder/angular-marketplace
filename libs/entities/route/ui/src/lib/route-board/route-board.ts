import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ROUTE_STATUSES, Route } from '@marketplace/entities/route/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RouteTitlePipe } from '../route-title-pipe';

/** Rounds in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-route-board',
  imports: [DatePipe, MarketLink, NumberPipe, RouteTitlePipe, TextPipe],
  templateUrl: './route-board.html',
  styleUrl: './route-board.scss',
})
export class RouteBoard {
  readonly routes = input.required<readonly Route[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ROUTE_STATUSES.map((status) => {
      const all = this.routes().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.distance ?? 0), 0),
      };
    }),
  );
}
