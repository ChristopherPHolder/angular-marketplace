import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierFootprintStore } from '@marketplace/sustainability/supplier-footprint/data-access';
import { ImprovedOptions, readImprovedOptions } from '../improved-options';

/** How many suppliers are approved. */
@Component({
  selector: 'sustainability-improved-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (suppliers.hasValue()) {
      @if (!suppliers.value().items.length) {
        <ds-empty-state
          [heading]="'There are no suppliers' | text"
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
          open="to go"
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
export class ImprovedWidget {
  private readonly widget = injectWidget<ImprovedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierFootprintStore);
  protected readonly options = readImprovedOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    pageSize: 100,
  }));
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
