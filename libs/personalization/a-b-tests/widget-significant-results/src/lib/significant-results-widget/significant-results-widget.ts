import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ExperimentLabel,
  ExperimentTitlePipe,
} from '@marketplace/entities/experiment/ui';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import {
  SignificantResultsOptions,
  readSignificantResultsOptions,
} from '../significant-results-options';

/** Finished tests that moved their measure. */
@Component({
  selector: 'personalization-significant-results-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    ExperimentLabel,
    ExperimentTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './significant-results-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((experiments.hasValue() && !experiments.value().items.length))`,
  },
})
export class SignificantResultsWidget {
  private readonly widget = injectWidget<SignificantResultsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ABTestsStore);
  protected readonly options = readSignificantResultsOptions(
    this.widget.options,
  );
  protected readonly experiments = this.store.list(() => ({
    sort: '-lift',
    filters: { status: 'finished' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.experiments.hasValue()
      ? (this.experiments.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ lift }) => !!lift);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
