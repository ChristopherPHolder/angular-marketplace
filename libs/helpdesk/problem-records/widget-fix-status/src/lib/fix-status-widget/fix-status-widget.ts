import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProblemRecordsStore } from '@marketplace/helpdesk/problem-records/data-access';
import { FixStatusOptions, readFixStatusOptions } from '../fix-status-options';

/** How many known problems are resolved. */
@Component({
  selector: 'helpdesk-fix-status-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (incidents.hasValue()) {
      @if (!incidents.value().items.length) {
        <ds-empty-state
          [heading]="'No problems were recorded' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="fixed"
          open="open"
        />
      }
    } @else if (incidents.error()) {
      <core-error-message
        message="We couldn’t load the incidents"
        (retry)="incidents.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((incidents.hasValue() && !incidents.value().items.length))`,
  },
})
export class FixStatusWidget {
  private readonly widget = injectWidget<FixStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProblemRecordsStore);
  protected readonly options = readFixStatusOptions(this.widget.options);
  protected readonly incidents = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.incidents.hasValue() ? (this.incidents.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'resolved')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
