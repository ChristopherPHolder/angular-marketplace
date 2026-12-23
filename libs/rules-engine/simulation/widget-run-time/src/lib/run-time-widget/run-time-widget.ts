import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ExperimentRow } from '@marketplace/entities/experiment/ui';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { RunTimeOptions, readRunTimeOptions } from '../run-time-options';

/** What is calculating now. */
@Component({
  selector: 'rules-engine-run-time-widget',
  imports: [EmptyState, ErrorMessage, ExperimentRow, LoadingState, TextPipe],
  templateUrl: './run-time-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((experiments.hasValue() && !experiments.value().items.length))`,
  },
})
export class RunTimeWidget {
  private readonly widget = injectWidget<RunTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SimulationStore);
  protected readonly options = readRunTimeOptions(this.widget.options);
  protected readonly experiments = this.store.list(() => ({
    sort: 'startedAt',
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
}
