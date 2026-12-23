import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

import { RouteTitlePipe } from '../route-title-pipe';

/** Everything about one round beside a list, in groups that fold. */
@Component({
  selector: 'entity-route-detail-panel',
  imports: [DatePipe, NumberPipe, RouteTitlePipe, TextPipe],
  templateUrl: './route-detail-panel.html',
  styleUrl: './route-detail-panel.scss',
})
export class RouteDetailPanel {
  readonly route = input.required<Route>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.route().id);
    this.copied.set(true);
  }
}
