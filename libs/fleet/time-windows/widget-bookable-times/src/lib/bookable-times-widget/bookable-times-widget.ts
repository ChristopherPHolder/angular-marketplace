import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeliveryAreaRow } from '@marketplace/entities/delivery-area/ui';
import { TimeWindowsStore } from '@marketplace/fleet/time-windows/data-access';
import {
  BookableTimesOptions,
  readBookableTimesOptions,
} from '../bookable-times-options';

/** Where buyers can book a time for their delivery. */
@Component({
  selector: 'fleet-bookable-times-widget',
  imports: [DeliveryAreaRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './bookable-times-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((deliveryAreas.hasValue() && !deliveryAreas.value().items.length))`,
  },
})
export class BookableTimesWidget {
  private readonly widget = injectWidget<BookableTimesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TimeWindowsStore);
  protected readonly options = readBookableTimesOptions(this.widget.options);
  protected readonly deliveryAreas = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
