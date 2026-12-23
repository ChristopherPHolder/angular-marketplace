import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

import { RouteLabel } from '../route-label/route-label';
import { RouteTitlePipe } from '../route-title-pipe';

/** One round on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-route-print-sheet',
  imports: [DatePipe, NumberPipe, RouteLabel, RouteTitlePipe, TextPipe],
  templateUrl: './route-print-sheet.html',
  styleUrl: './route-print-sheet.scss',
})
export class RoutePrintSheet {
  readonly route = input.required<Route>();

  protected print(): void {
    globalThis.print?.();
  }
}
