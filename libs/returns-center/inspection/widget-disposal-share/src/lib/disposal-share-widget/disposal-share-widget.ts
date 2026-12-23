import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InspectionStore } from '@marketplace/returns-center/inspection/data-access';
import {
  DisposalShareOptions,
  readDisposalShareOptions,
} from '../disposal-share-options';

/** How many items cannot be sold again. */
@Component({
  selector: 'returns-center-disposal-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!items.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing was inspected' | text"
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
          reached="retired"
          open="kept"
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
export class DisposalShareWidget {
  private readonly widget = injectWidget<DisposalShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InspectionStore);
  protected readonly options = readDisposalShareOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.items.hasValue() ? (this.items.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'retired')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
