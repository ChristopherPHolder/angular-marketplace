import { Component, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SyncRunRow } from '@marketplace/entities/sync-run/ui';
import {
  LastImportOptions,
  readLastImportOptions,
} from '../last-import-options';

/** What came in most recently. */
@Component({
  selector: 'catalog-ops-last-import-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SyncRunRow,
    TextPipe,
  ],
  templateUrl: './last-import-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((syncRuns.hasValue() && !syncRuns.value().items.length))`,
  },
})
export class LastImportWidget {
  private readonly widget = injectWidget<LastImportOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FeedsStore);
  protected readonly options = readLastImportOptions(this.widget.options);
  protected readonly syncRuns = this.store.syncRuns(() => ({
    sort: '-startedAt',
    pageSize: this.options.count,
  }));
}
