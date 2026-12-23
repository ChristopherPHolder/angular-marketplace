import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

import { RouteDetailPanel } from '../route-detail-panel/route-detail-panel';
import { RoutePrintSheet } from '../route-print-sheet/route-print-sheet';
import { RouteQuickEdit } from '../route-quick-edit/route-quick-edit';
import { RouteActivity } from '../route-activity/route-activity';
import { RouteFlow } from '../route-flow/route-flow';

/** More ways to look at one round. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-route-inspector',
  imports: [
    RouteActivity,
    RouteDetailPanel,
    RouteFlow,
    RoutePrintSheet,
    RouteQuickEdit,
    TextPipe,
  ],
  templateUrl: './route-inspector.html',
  styleUrl: './route-inspector.scss',
})
export class RouteInspector {
  readonly route = input.required<Route>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Route>>();

  protected readonly way = signal('');
}
