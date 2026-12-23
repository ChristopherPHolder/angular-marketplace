import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import {
  TopProjectsOptions,
  readTopProjectsOptions,
} from '../top-projects-options';

/** What the groups are called. */
const TOP_PROJECTS_GROUPS: Readonly<Record<string, string>> = {
  planned: 'Planned',
  running: 'Under way',
  paused: 'On hold',
  done: 'Done',
  cancelled: 'Cancelled',
};

/** What projects have spent, by state. */
@Component({
  selector: 'projects-top-projects-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (projects.hasValue()) {
      @if (!projects.value().items.length) {
        <ds-empty-state
          [heading]="'There are no projects' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Spent"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (projects.error()) {
      <core-error-message
        message="We couldn’t load the projects"
        (retry)="projects.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((projects.hasValue() && !projects.value().items.length))`,
  },
})
export class TopProjectsWidget {
  private readonly widget = injectWidget<TopProjectsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TimeOnProjectsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readTopProjectsOptions(this.widget.options);
  protected readonly projects = this.store.projects(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly format = computed(() => ({
    style: 'currency' as const,
    currency: this.currency(),
    maximumFractionDigits: 0,
  }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.projects.hasValue()
      ? (this.projects.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.spent?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(TOP_PROJECTS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
