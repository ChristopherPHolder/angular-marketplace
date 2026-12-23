import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';
import {
  AverageDurationOptions,
  readAverageDurationOptions,
} from '../average-duration-options';

/** What the groups are called. */
const AVERAGE_DURATION_GROUPS: Readonly<Record<string, string>> = {
  planned: 'Planned',
  running: 'Under way',
  paused: 'On hold',
  done: 'Done',
  cancelled: 'Cancelled',
};

/** Projects counted by where they stand. */
@Component({
  selector: 'projects-average-duration-widget',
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
          valueLabel="Projects"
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
export class AverageDurationWidget {
  private readonly widget = injectWidget<AverageDurationOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TemplatesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readAverageDurationOptions(this.widget.options);
  protected readonly projects = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.projects.hasValue()
      ? (this.projects.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(AVERAGE_DURATION_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
