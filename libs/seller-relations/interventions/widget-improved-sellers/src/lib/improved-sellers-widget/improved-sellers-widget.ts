import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InterventionsStore } from '@marketplace/seller-relations/interventions/data-access';
import {
  ImprovedSellersOptions,
  readImprovedSellersOptions,
} from '../improved-sellers-options';

/** How many interventions ended well. */
@Component({
  selector: 'seller-relations-improved-sellers-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (cases.hasValue()) {
      @if (!cases.value().items.length) {
        <ds-empty-state [heading]="'No intervention yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="improved"
          open="still watched"
        />
      }
    } @else if (cases.error()) {
      <core-error-message
        message="We couldn’t load the cases"
        (retry)="cases.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class ImprovedSellersWidget {
  private readonly widget = injectWidget<ImprovedSellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InterventionsStore);
  protected readonly options = readImprovedSellersOptions(this.widget.options);
  protected readonly cases = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.cases.hasValue() ? (this.cases.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'solved')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
