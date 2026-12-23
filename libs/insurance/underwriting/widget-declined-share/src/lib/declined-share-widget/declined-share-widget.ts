import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UnderwritingStore } from '@marketplace/insurance/underwriting/data-access';
import {
  DeclinedShareOptions,
  readDeclinedShareOptions,
} from '../declined-share-options';

/** How many were turned down. */
@Component({
  selector: 'insurance-declined-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (tasks.hasValue()) {
      @if (!tasks.value().items.length) {
        <ds-empty-state [heading]="'No decisions yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="declined"
          open="taken on"
        />
      }
    } @else if (tasks.error()) {
      <core-error-message
        message="We couldn’t load the tasks"
        (retry)="tasks.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class DeclinedShareWidget {
  private readonly widget = injectWidget<DeclinedShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(UnderwritingStore);
  protected readonly options = readDeclinedShareOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.tasks.hasValue() ? (this.tasks.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'cancelled')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
