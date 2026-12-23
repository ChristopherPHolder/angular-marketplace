import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

import { RouteBoard } from '../route-board/route-board';
import { RouteMonth } from '../route-month/route-month';
import { RouteTimeline } from '../route-timeline/route-timeline';
import { RouteBreakdown } from '../route-breakdown/route-breakdown';
import { RouteListSheet } from '../route-list-sheet/route-list-sheet';
import { RouteBulk } from '../route-bulk/route-bulk';

/** The rounds of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-route-ways',
  imports: [
    RouteBoard,
    RouteBreakdown,
    RouteBulk,
    RouteListSheet,
    RouteMonth,
    RouteTimeline,
    TextPipe,
  ],
  templateUrl: './route-ways.html',
  styleUrl: './route-ways.scss',
})
export class RouteWays {
  readonly routes = input.required<readonly Route[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Route['status'];
  }>();

  protected readonly way = signal('list');
}
