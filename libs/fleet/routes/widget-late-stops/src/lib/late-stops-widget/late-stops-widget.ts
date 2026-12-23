import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RoutesStore } from '@marketplace/fleet/routes/data-access';
import { LateStopsCompactRows } from '../late-stops-compact-rows/late-stops-compact-rows';
import { LateStopsOptions, readLateStopsOptions } from '../late-stops-options';
import { LateStopsTable } from '../late-stops-table/late-stops-table';

/** Deliveries that take longer than promised. */
@Component({
  selector: 'fleet-late-stops-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LateStopsCompactRows,
    LateStopsTable,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './late-stops-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class LateStopsWidget {
  private readonly widget = injectWidget<LateStopsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RoutesStore);
  protected readonly design = this.widget.design ?? 'compact-rows';
  protected readonly options = readLateStopsOptions(this.widget.options);
  protected readonly shipments = this.store.shipments(() => ({
    sort: 'expectedAt',
    filters: { status: 'delayed' },
    pageSize: this.options.count,
  }));
}
