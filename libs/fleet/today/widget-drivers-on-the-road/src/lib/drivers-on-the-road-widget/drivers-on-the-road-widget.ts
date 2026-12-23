import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RouteRow } from '@marketplace/entities/route/ui';
import { TodayStore } from '@marketplace/fleet/today/data-access';
import {
  DriversOnTheRoadOptions,
  readDriversOnTheRoadOptions,
} from '../drivers-on-the-road-options';

/** The tours of the drivers, and who is on them. */
@Component({
  selector: 'fleet-drivers-on-the-road-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RouteRow,
    TextPipe,
  ],
  templateUrl: './drivers-on-the-road-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((routes.hasValue() && !routes.value().items.length))`,
  },
})
export class DriversOnTheRoadWidget {
  private readonly widget = injectWidget<DriversOnTheRoadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readDriversOnTheRoadOptions(this.widget.options);
  protected readonly routes = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
