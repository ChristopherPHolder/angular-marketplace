import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { CleaningStore } from '@marketplace/facilities/cleaning/data-access';
import {
  MissedAreasOptions,
  readMissedAreasOptions,
} from '../missed-areas-options';

/** Rounds that are waiting to be finished. */
@Component({
  selector: 'facilities-missed-areas-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TaskRow, TextPipe],
  templateUrl: './missed-areas-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class MissedAreasWidget {
  private readonly widget = injectWidget<MissedAreasOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CleaningStore);
  protected readonly options = readMissedAreasOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
