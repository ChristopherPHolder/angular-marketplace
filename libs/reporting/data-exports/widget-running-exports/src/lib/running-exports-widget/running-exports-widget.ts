import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { DataExportsStore } from '@marketplace/reporting/data-exports/data-access';
import {
  RunningExportsOptions,
  readRunningExportsOptions,
} from '../running-exports-options';

/** Exports still being put together. */
@Component({
  selector: 'reporting-running-exports-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './running-exports-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class RunningExportsWidget {
  private readonly widget = injectWidget<RunningExportsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DataExportsStore);
  protected readonly options = readRunningExportsOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
