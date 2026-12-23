import { Component, inject } from '@angular/core';
import { ContentEnrichmentStore } from '@marketplace/catalog-ops/content-enrichment/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import {
  DraftsToCheckOptions,
  readDraftsToCheckOptions,
} from '../drafts-to-check-options';

/** Writing tasks waiting for a second look. */
@Component({
  selector: 'catalog-ops-drafts-to-check-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './drafts-to-check-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class DraftsToCheckWidget {
  private readonly widget = injectWidget<DraftsToCheckOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ContentEnrichmentStore);
  protected readonly options = readDraftsToCheckOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
