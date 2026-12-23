import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { MaintenanceStore } from '@marketplace/fleet/maintenance/data-access';
import {
  NextInspectionsOptions,
  readNextInspectionsOptions,
} from '../next-inspections-options';

/** Checks and repairs that are due, the soonest first. */
@Component({
  selector: 'fleet-next-inspections-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './next-inspections-widget.html',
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
export class NextInspectionsWidget {
  private readonly widget = injectWidget<NextInspectionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MaintenanceStore);
  protected readonly options = readNextInspectionsOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { kind: 'maintenance' },
    pageSize: this.options.count,
  }));
}
