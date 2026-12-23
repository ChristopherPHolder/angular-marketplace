import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';
import {
  TracesStoredOptions,
  readTracesStoredOptions,
} from '../traces-stored-options';

/** How many reports are published and kept. */
@Component({
  selector: 'rules-engine-traces-stored-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (reports.hasValue()) {
      @if (!reports.value().items.length) {
        <ds-empty-state [heading]="'No traces yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="kept"
          open="not kept"
        />
      }
    } @else if (reports.error()) {
      <core-error-message
        message="We couldn’t load the reports"
        (retry)="reports.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reports.hasValue() && !reports.value().items.length))`,
  },
})
export class TracesStoredWidget {
  private readonly widget = injectWidget<TracesStoredOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DecisionLogStore);
  protected readonly options = readTracesStoredOptions(this.widget.options);
  protected readonly reports = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.reports.hasValue() ? (this.reports.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'published')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
