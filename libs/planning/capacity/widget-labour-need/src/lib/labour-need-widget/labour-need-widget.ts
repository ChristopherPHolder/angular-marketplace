import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreRow } from '@marketplace/entities/store/ui';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';
import {
  LabourNeedOptions,
  readLabourNeedOptions,
} from '../labour-need-options';

/** Stores that are planned or on a break. */
@Component({
  selector: 'planning-labour-need-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StoreRow,
    TextPipe,
  ],
  templateUrl: './labour-need-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class LabourNeedWidget {
  private readonly widget = injectWidget<LabourNeedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CapacityStore);
  protected readonly options = readLabourNeedOptions(this.widget.options);
  protected readonly stores = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'planned' },
    pageSize: this.options.count,
  }));
}
