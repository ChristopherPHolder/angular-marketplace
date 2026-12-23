import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

import { RouteTitlePipe } from '../route-title-pipe';

/** All rounds as one table for paper, with sums below. */
@Component({
  selector: 'entity-route-list-sheet',
  imports: [DatePipe, NumberPipe, RouteTitlePipe, TextPipe],
  templateUrl: './route-list-sheet.html',
  styleUrl: './route-list-sheet.scss',
})
export class RouteListSheet {
  readonly routes = input.required<readonly Route[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.routes();
    return {
      distance: all.reduce((total, one) => total + (one.distance ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
