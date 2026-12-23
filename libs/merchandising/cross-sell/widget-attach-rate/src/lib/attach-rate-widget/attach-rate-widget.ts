import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';
import {
  AttachRateOptions,
  readAttachRateOptions,
} from '../attach-rate-options';

/** How many pairings reach shoppers. */
@Component({
  selector: 'merchandising-attach-rate-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (businessRules.hasValue()) {
      @if (!businessRules.value().items.length) {
        <ds-empty-state [heading]="'No pairs yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="live"
          open="not yet live"
        />
      }
    } @else if (businessRules.error()) {
      <core-error-message
        message="We couldn’t load the rules"
        (retry)="businessRules.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class AttachRateWidget {
  private readonly widget = injectWidget<AttachRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CrossSellStore);
  protected readonly options = readAttachRateOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.businessRules.hasValue()
      ? (this.businessRules.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'live')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
