import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { POLICY_AREA_OPTIONS } from '@marketplace/entities/policy/model';
import { PolicyLabel, PolicyTitlePipe } from '@marketplace/entities/policy/ui';
import { MetricDefinitionsStore } from '@marketplace/reporting/metric-definitions/data-access';
import {
  OwnersMissingOptions,
  readOwnersMissingOptions,
} from '../owners-missing-options';

/** Definitions nobody looks after. */
@Component({
  selector: 'reporting-owners-missing-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PolicyLabel,
    PolicyTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './owners-missing-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((policies.hasValue() && !policies.value().items.length))`,
  },
})
export class OwnersMissingWidget {
  private readonly widget = injectWidget<OwnersMissingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MetricDefinitionsStore);
  protected readonly options = readOwnersMissingOptions(this.widget.options);
  protected readonly policies = this.store.policies(() => ({
    sort: 'title',
    filters: { status: 'published' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.policies.hasValue()
      ? (this.policies.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ ownerId }) => !ownerId);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly areaOptions = POLICY_AREA_OPTIONS;
}
