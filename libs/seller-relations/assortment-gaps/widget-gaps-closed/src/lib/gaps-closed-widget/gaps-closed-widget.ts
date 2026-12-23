import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';
import {
  GapsClosedOptions,
  readGapsClosedOptions,
} from '../gaps-closed-options';

/** How many of the gaps have been filled. */
@Component({
  selector: 'seller-relations-gaps-closed-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (goals.hasValue()) {
      @if (!goals.value().items.length) {
        <ds-empty-state
          [heading]="'No gap is being worked on' | text"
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
          reached="closed"
          open="open"
        />
      }
    } @else if (goals.error()) {
      <core-error-message
        message="We couldn’t load the goals"
        (retry)="goals.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((goals.hasValue() && !goals.value().items.length))`,
  },
})
export class GapsClosedWidget {
  private readonly widget = injectWidget<GapsClosedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssortmentGapsStore);
  protected readonly options = readGapsClosedOptions(this.widget.options);
  protected readonly goals = this.store.goals(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.goals.hasValue() ? (this.goals.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'reached')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
