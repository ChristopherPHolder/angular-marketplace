import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RequestsForProposalStore } from '@marketplace/sourcing/requests-for-proposal/data-access';
import {
  EvaluatorProgressOptions,
  readEvaluatorProgressOptions,
} from '../evaluator-progress-options';

/** How many proposals were read and judged. */
@Component({
  selector: 'sourcing-evaluator-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (documents.hasValue()) {
      @if (!documents.value().items.length) {
        <ds-empty-state
          [heading]="'No proposal has arrived' | text"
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
          reached="evaluated"
          open="to read"
        />
      }
    } @else if (documents.error()) {
      <core-error-message
        message="We couldn’t load the documents"
        (retry)="documents.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class EvaluatorProgressWidget {
  private readonly widget = injectWidget<EvaluatorProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsForProposalStore);
  protected readonly options = readEvaluatorProgressOptions(
    this.widget.options,
  );
  protected readonly documents = this.store.documents(() => ({
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.documents.hasValue() ? (this.documents.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'final')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
