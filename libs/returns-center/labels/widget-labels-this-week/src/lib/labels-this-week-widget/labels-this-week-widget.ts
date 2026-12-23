import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { LabelsStore } from '@marketplace/returns-center/labels/data-access';
import {
  LabelsThisWeekOptions,
  readLabelsThisWeekOptions,
} from '../labels-this-week-options';

/** Parcels on their way back. */
@Component({
  selector: 'returns-center-labels-this-week-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, ShipmentRow, TextPipe],
  templateUrl: './labels-this-week-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class LabelsThisWeekWidget {
  private readonly widget = injectWidget<LabelsThisWeekOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LabelsStore);
  protected readonly options = readLabelsThisWeekOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: '-sentAt',
    filters: { status: 'sent' },
    pageSize: this.options.count,
  }));
}
