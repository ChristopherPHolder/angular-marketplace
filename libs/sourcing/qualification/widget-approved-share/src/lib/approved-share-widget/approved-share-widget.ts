import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import {
  ApprovedShareOptions,
  readApprovedShareOptions,
} from '../approved-share-options';

/** The share of suppliers that passed. */
@Component({
  selector: 'sourcing-approved-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (suppliers.hasValue()) {
      @if (!suppliers.value().items.length) {
        <ds-empty-state
          [heading]="'No supplier was checked yet' | text"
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
          reached="approved"
          open="not yet"
        />
      }
    } @else if (suppliers.error()) {
      <core-error-message
        message="We couldn’t load the suppliers"
        (retry)="suppliers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class ApprovedShareWidget {
  private readonly widget = injectWidget<ApprovedShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QualificationStore);
  protected readonly options = readApprovedShareOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.suppliers.hasValue() ? (this.suppliers.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'approved')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
