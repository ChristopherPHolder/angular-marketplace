import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PackagingStore } from '@marketplace/shipping-desk/packaging/data-access';
import { VoidSpaceOptions, readVoidSpaceOptions } from '../void-space-options';

/** How many items have their size, so boxes fit. */
@Component({
  selector: 'shipping-desk-void-space-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!items.value().items.length) {
        <ds-empty-state [heading]="'No items yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="measured"
          open="unmeasured"
        />
      }
    } @else if (items.error()) {
      <core-error-message
        message="We couldn’t load the items"
        (retry)="items.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class VoidSpaceWidget {
  private readonly widget = injectWidget<VoidSpaceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PackagingStore);
  protected readonly options = readVoidSpaceOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.items.hasValue() ? (this.items.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'approved')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
