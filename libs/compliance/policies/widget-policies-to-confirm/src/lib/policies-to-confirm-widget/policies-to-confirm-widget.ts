import { Component, computed, inject } from '@angular/core';
import { PoliciesStore } from '@marketplace/compliance/policies/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PoliciesToConfirmOptions,
  readPoliciesToConfirmOptions,
} from '../policies-to-confirm-options';

/** How many of the rules are in force and ready to be confirmed. */
@Component({
  selector: 'compliance-policies-to-confirm-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (documents.hasValue()) {
      @if (!documents.value().items.length) {
        <ds-empty-state
          [heading]="'There are no policies yet' | text"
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
          reached="in force"
          open="still being written"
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
export class PoliciesToConfirmWidget {
  private readonly widget = injectWidget<PoliciesToConfirmOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PoliciesStore);
  protected readonly options = readPoliciesToConfirmOptions(
    this.widget.options,
  );
  protected readonly documents = this.store.list(() => ({
    filters: { kind: 'policy' },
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
