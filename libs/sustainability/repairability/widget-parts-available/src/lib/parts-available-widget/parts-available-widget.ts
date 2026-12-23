import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { RepairabilityStore } from '@marketplace/sustainability/repairability/data-access';
import {
  PartsAvailableOptions,
  readPartsAvailableOptions,
} from '../parts-available-options';

/** Items whose spare parts are on file. */
@Component({
  selector: 'sustainability-parts-available-widget',
  imports: [EmptyState, ErrorMessage, ItemRow, LoadingState, TextPipe],
  templateUrl: './parts-available-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class PartsAvailableWidget {
  private readonly widget = injectWidget<PartsAvailableOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RepairabilityStore);
  protected readonly options = readPartsAvailableOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: 'name',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
